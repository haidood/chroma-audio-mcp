# Chroma Audio MCP Server

Official Model Context Protocol (MCP) server and zero-dependency Node.js stdio bridge for **Chroma Audio**: 38 native Win64 VST3/VST2 and Universal macOS AU/VST3 studio plugins (26 Win64 VST3/VST2 plus 12 Universal macOS AUv2 and 11 Universal VST3 plugins, Apple Silicon M1-M4 and Intel, 12/12 `auval -v` and 47/47 Steinberg VST 3.8.1 validated). Compiled in native C++ with 5 free forever plugins (`$0`) plus Chroma Pocket, the Indie Mix Pack (`$5` one-time), the Complete 38-plugin Win64 + macOS Suite (`$15` one-time), unrestricted 14-day zero-signup trials, and zero iLok.

- **Remote Streamable HTTP Endpoint**: `https://chroma-cdn.chromaaudio.workers.dev/mcp` (public, read-only, zero auth required, 8 tools, 3 resources)
- **Browser DSP Bench (`/demo`)**: [Audition local WAV/MP3 files in-browser via WebAudio with zero upload](https://chroma-cdn.chromaaudio.workers.dev/demo)
- **BandLab 2027 Migration Hub (`/bandlab`)**: [Cloud-to-local migration guide and free offline plugin pack](https://chroma-cdn.chromaaudio.workers.dev/bandlab)
- **5 Free Forever Plugins + Chroma Pocket (`$0`)**: [Free VST3 and AU Hub](https://haidood.github.io/chroma-release/free-vst-plugins/) | [Chroma Pocket Browser/Mobile Studio](https://haidood.github.io/chroma-release/pocket/)
- **Universal macOS AUv2 + VST3 Downloads (`v2026.12.28-macos`)**: [12 AUv2 Suite](https://chroma-cdn.chromaaudio.workers.dev/download/macosau) | [11 VST3 Suite](https://chroma-cdn.chromaaudio.workers.dev/download/macosvst3) | [Free macOS ChromaWidener](https://chroma-cdn.chromaaudio.workers.dev/download/macoswidener)
- **Indie Mix Pack (`$5` one-time)**: [ChromaComp + ChromaDelay + ChromaVerb + 15.97 MB Holiday WAV/MIDI Pack](https://chroma-cdn.chromaaudio.workers.dev/buy?sku=CHRM-SUPPORTER-5)
- **Complete 38-Plugin Win64 + macOS Suite (`$15` one-time)**: [Direct Suite Checkout](https://chroma-cdn.chromaaudio.workers.dev/buy) | [Free Holiday Pass (Through Jan 5)](https://chroma-cdn.chromaaudio.workers.dev/xmas) | [Full Catalog and Demos](https://haidood.github.io/chroma-release/)
- **GitHub Releases**: [macOS `v2026.12.28-macos`](https://github.com/haidood/chroma-release/releases/tag/v2026.12.28-macos) | [Win64 `v2026.12.27`](https://github.com/haidood/chroma-release/releases/tag/v2026.12.27)
- **Press Kit, Showcase and Community**: [Press Hub](https://haidood.github.io/chroma-release/press/) | [32s C++ DSP Video](https://chroma-cdn.chromaaudio.workers.dev/assets/videos/ChromaAudio_Suite_Showcase_16x9.mp4) | [Chroma Audio Discord](https://discord.gg/PkSZBJ6uTU)

## Glama MCP Directory

[![haidood/chroma-audio-mcp MCP server](https://glama.ai/mcp/servers/haidood/chroma-audio-mcp/badges/score.svg)](https://glama.ai/mcp/servers/haidood/chroma-audio-mcp)
[![Chroma Audio MCP connector](https://glama.ai/mcp/connectors/io.github.haidood/chroma-audio-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.haidood/chroma-audio-mcp)

Try Chroma Audio MCP online before installing:
- Browse all 8 tool schemas and inspect the live quality score on the [Glama MCP Server listing](https://glama.ai/mcp/servers/haidood/chroma-audio-mcp) or the [Glama Remote MCP Connector listing](https://glama.ai/mcp/connectors/io.github.haidood/chroma-audio-mcp).
- Test live read-only tool calls directly in your browser using the [Glama MCP Inspector](https://glama.ai/mcp/inspector).

## Instant Remote Setup (Zero Install)

Connect any Streamable HTTP-capable MCP client directly to `https://chroma-cdn.chromaaudio.workers.dev/mcp` with no API keys or login.

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "chroma-audio": {
      "url": "https://chroma-cdn.chromaaudio.workers.dev/mcp"
    }
  }
}
```

### Antigravity (`mcp_config.json`)

```json
{
  "mcpServers": {
    "chroma-audio": {
      "serverUrl": "https://chroma-cdn.chromaaudio.workers.dev/mcp"
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

Use either remote connector support or the zero-dependency local stdio bridge included in this repository:

```json
{
  "mcpServers": {
    "chroma-audio": {
      "command": "node",
      "args": ["/path/to/chroma-audio-mcp/bin/chroma-audio-mcp.mjs"]
    }
  }
}
```

Or run the bridge directly via `npx` from GitHub:

```json
{
  "mcpServers": {
    "chroma-audio": {
      "command": "npx",
      "args": ["-y", "github:haidood/chroma-audio-mcp"]
    }
  }
}
```

## Local Stdio-to-HTTP Bridge

`bin/chroma-audio-mcp.mjs` is a zero-dependency Node 18+ JSON-RPC 2.0 stdio bridge that forwards newline-delimited MCP requests directly to the Cloudflare Workers Streamable HTTP endpoint (`https://chroma-cdn.chromaaudio.workers.dev/mcp`).

### Quick Local Smoke Test

```bash
printf '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"smoke","version":"1.0.0"}}}
{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}
' | node ./bin/chroma-audio-mcp.mjs
```

### Environment Configuration

- `CHROMA_MCP_URL`: Override the upstream Streamable HTTP URL (default: `https://chroma-cdn.chromaaudio.workers.dev/mcp`).
- `CHROMA_MCP_DEBUG=1`: Write bridge diagnostics to `stderr` while keeping `stdout` strictly valid JSON-RPC.

## Available MCP Tools (8)

All 8 tools are public, read-only, and idempotent (`readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`).

| Tool | Parameters | Description |
| :--- | :--- | :--- |
| `search_chroma_plugins` | `query?` (string), `free_only?` (boolean), `max_price_usd?` (number) | Search all 38 native Win64 VST3/VST2 and Universal macOS AU/VST3 Chroma Audio plugins by name, DSP role, price ceiling, or free-forever status (supports English, Chinese, Japanese, and Spanish terms). |
| `recommend_plugin_chain` | `goal` (string, required) | Build a curated Chroma Audio plugin chain for a specific production goal (vocals, drums, mastering, bass/808, synths, free starter). |
| `calculate_bundle_quote` | `plugins` (string[], required) | Calculate exact cost of selected Chroma Audio plugins and compare options against the `$5` Indie Mix Pack and `$15` Complete 38-plugin Win64 + macOS Suite (offline perpetual keys, zero subscription). |
| `get_free_downloads` | none | Get direct Cloudflare R2 CDN links for the 5 free forever plugins (`$0`), Universal macOS AU/VST3 suites, Chroma Pocket free phone/browser groovebox, Browser DSP Bench (`/demo`), and BandLab 2027 Migration Hub (`/bandlab`). |
| `get_verification_proofs` | none | Get SHA-256 checksums and byte sizes for every unsigned indie R2 binary plus direct URLs to Steinberg VST 3.8.1 validator reports and multi-rate Ryzen benchmark JSON. |
| `get_live_traction_stats` | none | Get real-time D1 download counts, unique daily visitors, format breakdown, day-0 telemetry scope, and AI agent query metrics. |
| `get_plugin_details` | `plugin_id` (string, required) | Fetch the complete spec sheet for a single named Chroma Audio plugin including DSP architecture, Win64 and macOS formats, pricing, audio demo URL, and direct download/checkout links. |
| `list_bundles_and_licensing` | none | List all Chroma Audio licensing tiers: 5 free forever plugins (`$0`) plus Chroma Pocket, the `$5` one-time Indie Mix Pack, the `$15` one-time Complete 38-plugin Win64 + macOS Suite, the Free Holiday Pass through Jan 5, and the January 22, 2027 BandLab Studio migration resources. |

## Available MCP Resources (3)

| URI | MIME Type | Contents |
| :--- | :--- | :--- |
| `chroma://catalog` | `application/json` | Full structured JSON catalog of all 38 Win64 and Universal macOS Chroma Audio plugins, categories, presets, and links. |
| `chroma://checksums` | `application/json` | SHA-256 checksums, byte lengths, and Steinberg VST 3.8.1 validator evidence for unsigned indie binaries. |
| `chroma://llms` | `text/markdown` | Concise `llms.txt` markdown index for AI coding and discovery agents. |

## Free Plugins, Browser Tools, Scoop Install and Licensing

### Permanently Free (`$0` Forever, Zero Signup)

- **5 Free Forever Desktop Plugins (`$0`)**: `ChromaWidener` (Win64 VST3/VST2 and Universal macOS AUv2/VST3 via [macOS download](https://chroma-cdn.chromaaudio.workers.dev/download/macoswidener)), `ChromaTransientShaper`, `ChromaMirror`, `ChromaShave`, and `Chroma27` ([Free VST3 and AU Hub](https://haidood.github.io/chroma-release/free-vst-plugins/)).
- **Chroma Pocket**: Free 8-track browser and mobile synth, drum machine, and DAW MIDI exporter with zero login and zero ads ([Web PWA / Android APK / iOS AltStore](https://haidood.github.io/chroma-release/pocket/)).
- **Browser DSP Bench (`/demo`)**: Drop local WAV or MP3 files into the browser to audition WebAudio DSP processing with zero file upload ([Open `/demo`](https://chroma-cdn.chromaaudio.workers.dev/demo)).
- **BandLab 2027 Migration Hub (`/bandlab`)**: Free cloud-to-local migration checklist, offline DAW alternatives, and zero-signup plugin downloads ([Open `/bandlab`](https://chroma-cdn.chromaaudio.workers.dev/bandlab)).

### Install Free VST3s on Windows via Scoop

```powershell
scoop bucket add chroma https://github.com/haidood/scoop-chroma-audio
scoop install chromawidener chromatransientshaper
```

Or install the full suite installer and updater (5 free forever plugins plus unrestricted 14-day zero-signup trials on paid plugins):

```powershell
scoop install chroma-audio-updater
```

### Perpetual Offline Licensing

All paid tiers use perpetual offline `CHRM-V2` keys valid on up to 3 Windows or macOS workstations, with zero subscriptions, zero iLok, unrestricted 14-day zero-signup trials, and a 14-day money-back guarantee. Binaries are unsigned indie C++ builds with published SHA-256 checksums at `https://chroma-cdn.chromaaudio.workers.dev/checksums.json`.

- **Indie Mix Pack (`$5` one-time)**: `ChromaComp` + `ChromaDelay` + `ChromaVerb` + 15.97 MB Holiday WAV/MIDI Pack: https://chroma-cdn.chromaaudio.workers.dev/buy?sku=CHRM-SUPPORTER-5
- **Complete 38-Plugin Win64 + macOS Suite (`$15` one-time)**: All 26 Win64 VST3/VST2 and 12 Universal macOS AUv2/VST3 plugins: https://chroma-cdn.chromaaudio.workers.dev/buy
- **Free Holiday Pass (Through Jan 5)**: Full suite access through January 5, 2027 with no card required: https://chroma-cdn.chromaaudio.workers.dev/xmas
- **Live Audio Demos, Free Downloads and Full Catalog**: https://haidood.github.io/chroma-release/

## Machine-Readable Discovery Files

- **Server Card**: `https://chroma-cdn.chromaaudio.workers.dev/.well-known/mcp/server-card.json`
- **MCP Registry Manifest**: [`server.json`](./server.json)
- **Glama Manifest**: [`glama.json`](./glama.json)
- **Smithery Manifest**: [`smithery.yaml`](./smithery.yaml)
- **LLMs Index**: `https://haidood.github.io/chroma-release/llms.txt`

## License

MIT. See [LICENSE](./LICENSE).
