#!/usr/bin/env node
/**
 * chroma-audio-mcp -- Zero-dependency Node 18+ JSON-RPC stdio-to-Streamable-HTTP bridge
 * Forwards MCP stdio JSON-RPC 2.0 traffic cleanly to the public read-only Chroma Audio
 * remote MCP server (default: https://chroma-cdn.chromaaudio.workers.dev/mcp).
 *
 * License: MIT
 */

import readline from "node:readline";

const DEFAULT_MCP_URL = "https://chroma-cdn.chromaaudio.workers.dev/mcp";
const PKG_VERSION = "1.0.0";
const DEBUG = process.env.CHROMA_MCP_DEBUG === "1";

function parseArgs(argv) {
  let endpoint = process.env.CHROMA_MCP_URL || DEFAULT_MCP_URL;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      process.stdout.write(
        [
          "chroma-audio-mcp v" + PKG_VERSION,
          "Zero-dependency MCP stdio-to-Streamable-HTTP bridge for Chroma Audio.",
          "",
          "Usage:",
          "  chroma-audio-mcp [--url <endpoint>]",
          "",
          "Environment:",
          "  CHROMA_MCP_URL    Override remote MCP URL (default: " + DEFAULT_MCP_URL + ")",
          "  CHROMA_MCP_DEBUG  Set to 1 to log diagnostics to stderr",
          ""
        ].join("\n")
      );
      process.exit(0);
    } else if (arg === "--version" || arg === "-v") {
      process.stdout.write(PKG_VERSION + "\n");
      process.exit(0);
    } else if (arg === "--url" && i + 1 < argv.length) {
      endpoint = argv[++i];
    } else if (arg.startsWith("--url=")) {
      endpoint = arg.slice("--url=".length);
    }
  }
  return endpoint;
}

const ENDPOINT = parseArgs(process.argv.slice(2));
let sessionId = null;

function logDebug(msg) {
  if (DEBUG) {
    process.stderr.write("[chroma-audio-mcp] " + msg + "\n");
  }
}

function writeJsonLine(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function writeJsonRpcError(id, code, message, data) {
  if (id === undefined) {
    // Per JSON-RPC 2.0, do not reply to notifications on stdout.
    logDebug("Notification error (" + code + "): " + message);
    return;
  }
  const err = { code, message };
  if (data !== undefined) {
    err.data = data;
  }
  writeJsonLine({ jsonrpc: "2.0", id, error: err });
}

function emitSsePayloads(rawText) {
  // Parse Server-Sent Events frames (text/event-stream) and emit each JSON-RPC payload.
  const lines = rawText.split(/\r?\n/);
  let dataBuf = [];

  const flushEvent = () => {
    if (dataBuf.length === 0) return;
    const payload = dataBuf.join("\n").trim();
    dataBuf = [];
    if (!payload) return;
    try {
      const parsed = JSON.parse(payload);
      writeJsonLine(parsed);
    } catch {
      logDebug("Skipping non-JSON SSE event data");
    }
  };

  for (const line of lines) {
    if (line === "") {
      flushEvent();
    } else if (line.startsWith("data:")) {
      dataBuf.push(line.slice(5).trimStart());
    }
  }
  flushEvent();
}

async function forwardMessage(rawLine) {
  const trimmed = rawLine.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    writeJsonRpcError(null, -32700, "Parse error: invalid JSON on stdin", String(err));
    return;
  }

  const isBatch = Array.isArray(parsed);
  const requestId = !isBatch && parsed && typeof parsed === "object" && Object.prototype.hasOwnProperty.call(parsed, "id")
    ? parsed.id
    : undefined;
  const isNotification = !isBatch && requestId === undefined;

  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream",
    "User-Agent": "chroma-audio-mcp/" + PKG_VERSION
  };
  if (sessionId) {
    headers["Mcp-Session-Id"] = sessionId;
  }

  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: trimmed
    });
  } catch (err) {
    writeJsonRpcError(requestId, -32603, "Failed to reach Chroma Audio MCP server: " + String(err));
    return;
  }

  const nextSession = response.headers.get("mcp-session-id");
  if (nextSession) {
    sessionId = nextSession;
  }

  if (response.status === 202 || response.status === 204) {
    logDebug("Accepted (" + response.status + ")");
    return;
  }

  const contentType = (response.headers.get("content-type") || "").toLowerCase();
  const bodyText = await response.text();

  if (!response.ok) {
    // If upstream returned a structured JSON-RPC error object, forward it cleanly.
    try {
      const errObj = JSON.parse(bodyText);
      if (errObj && typeof errObj === "object" && errObj.jsonrpc === "2.0") {
        if (!isNotification) {
          writeJsonLine(errObj);
        }
        return;
      }
    } catch {
      // Fall through to synthesized JSON-RPC error.
    }
    writeJsonRpcError(
      requestId,
      -32603,
      "Upstream MCP HTTP error " + response.status,
      bodyText.slice(0, 500)
    );
    return;
  }

  if (!bodyText.trim()) {
    return;
  }

  if (contentType.includes("text/event-stream")) {
    emitSsePayloads(bodyText);
    return;
  }

  try {
    const jsonResp = JSON.parse(bodyText);
    if (isNotification) {
      return;
    }
    writeJsonLine(jsonResp);
  } catch (err) {
    writeJsonRpcError(
      requestId,
      -32603,
      "Invalid JSON response from upstream MCP server: " + String(err)
    );
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity
});

let queue = Promise.resolve();

rl.on("line", (line) => {
  queue = queue.then(() => forwardMessage(line)).catch((err) => {
    logDebug("Unhandled bridge error: " + String(err));
  });
});

rl.on("close", () => {
  queue.finally(() => {
    process.exit(0);
  });
});
