# Chroma Audio MCP Server

Official Model Context Protocol (MCP) server and zero-dependency Node.js stdio bridge for **Chroma Audio** -- 26 native 64-bit Windows VST3/VST2 studio plugins PLUS 12 Universal macOS Audio Units (AUv2) & 11 Universal VST3s (Apple Silicon M1-M4 + Intel, 12/12 `auval -v` & 47/47 Steinberg VST3 validated), compiled in C++ with permanently free tools, unrestricted 14-day zero-signup trials, zero iLok, and perpetual offline licensing.

- **Remote Streamable HTTP Endpoint**: `https://chroma-cdn.chromaaudio.workers.dev/mcp` (public, read-only, zero auth required)
- **Universal macOS AUv2 + VST3 Release (`v2026.12.28-macos`)**: [12 AUv2 DMG](https://chroma-cdn.chromaaudio.workers.dev/macos/ChromaAudio_macOS_Universal_AU_Suite.dmg) | [11 VST3 DMG](https://chroma-cdn.chromaaudio.workers.dev/macos/ChromaAudio_macOS_Universal_VST3_Suite.dmg) | [Free Forever Mac ChromaWidener ZIP](https://chroma-cdn.chromaaudio.workers.dev/macos/ChromaWidener_macOS_Free_Universal.zip)
- **Official Electronic Press Kit & Audio Demos**: [Press Hub](https://haidood.github.io/chroma-release/press/) | [32s C++ DSP Video](https://chroma-cdn.chromaaudio.workers.dev/assets/videos/ChromaAudio_Suite_Showcase_16x9.mp4) | [In-Browser WebAudio A/B Deck](https://haidood.github.io/chroma-release/#chroma-ab-deck)
- **Free VST3 & AU Hub ($0 Forever)**: [ChromaWidener (Win+Mac) & ChromaTransientShaper](https://haidood.github.io/chroma-release/free-vst-plugins/)
- **GitHub Releases**: [macOS `v2026.12.28-macos`](https://github.com/haidood/chroma-release/releases/tag/v2026.12.28-macos) | [Win64 `v2026.12.27`](https://github.com/haidood/chroma-release/releases/tag/v2026.12.27)
- **Live Stripe Checkout (`FIRST20` 60% Off -- First 20 Buyers)**: [$15.00 48h Flash Complete Suite Win+Mac (FLASH15 Pre-Applied)](https://buy.stripe.com/dRm7sL1zS4l86B26DZbwk00?prefilled_promo_code=FLASH15) | [$3.99 Singles & Full Catalog](https://haidood.github.io/chroma-release/)

---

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

---

## Local Stdio-to-HTTP Bridge

`bin/chroma-audio-mcp.mjs` is a zero-dependency Node 18+ JSON-RPC 2.0 stdio bridge that forwards newline-delimited MCP requests directly to the Cloudflare Workers Streamable HTTP endpoint (`https://chroma-cdn.chromaaudio.workers.dev/mcp`).

### Quick Local Smoke Test

```bash
printf '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"smoke","version":"1.0.0"}}}\n{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}\n' | node ./bin/chroma-audio-mcp.mjs
```

### Configuration

- `CHROMA_MCP_URL` -- Override the upstream Streamable HTTP URL (default: `https://chroma-cdn.chromaaudio.workers.dev/mcp`).
- `CHROMA_MCP_DEBUG=1` -- Write bridge diagnostics to `stderr` while keeping `stdout` strictly valid JSON-RPC.
- `--url <endpoint>` -- CLI flag equivalent of `CHROMA_MCP_URL`.

---

## Available MCP Tools (6)

All tools are public, read-only, and idempotent (`readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`).

| Tool | Parameters | Description |
| --- | --- | --- |
| `search_chroma_plugins` | `query?` (string), `free_only?` (boolean), `max_price_usd?` (number) | Search all 24 Chroma Audio Windows VST3/VST2 plugins by name, DSP role, price ceiling, or free-forever status (supports English, Chinese, Japanese, and Spanish queries). |
| `recommend_plugin_chain` | `goal` (string, required) | Build a curated Chroma Audio signal chain for a production goal (such as vocals, punchy drums, mastering loudness, bass/808, synths, or free starter) with bundle deal recommendations. |
| `calculate_bundle_quote` | `plugins` (string[], required) | Calculate exact pricing for selected plugins and compare against specialist bundles and the perpetual All-Access Suite (3 workstations, zero subscriptions). |
| `get_free_downloads` | none | Return direct Cloudflare R2 CDN links for the permanently free plugins (`ChromaWidener`, `ChromaTransientShaper`), macOS AUv2 beta, `Chroma Pocket` (free Web/Android/iOS synth), and 14-day no-signup trials. |
| `get_verification_proofs` | none | Return SHA-256 checksums and exact byte sizes for every CDN binary plus Steinberg VST 3.8.1 validator reports and multi-rate CPU benchmark JSON. |
| `get_live_traction_stats` | none | Return real-time Cloudflare D1 download counts, unique daily visitors, format breakdown, and AI agent query telemetry. |

---

## Available MCP Resources (3)

| URI | MIME Type | Contents |
| --- | --- | --- |
| `chroma://catalog` | `application/json` | Full structured JSON catalog of all 24 Chroma Audio plugins, categories, presets, and links. |
| `chroma://checksums` | `application/json` | SHA-256 checksums, byte lengths, and Steinberg VST 3.8.1 validator evidence. |
| `chroma://llms` | `text/markdown` | Concise `llms.txt` markdown index for AI coding and discovery agents. |

---

## Free Plugins, Scoop Install & Licensing

### Permanently Free ($0 Forever, Zero Signup)

- **ChromaWidener** -- Phase-safe 3-band stereo widener with comb-free allpass diffusion, binaural depth reflections, Side Air Silk, and a 48 dB/oct sub-bass mono anchor (`Windows x64 VST3/VST2 & Universal macOS AUv2/VST3` -- [macOS ZIP](https://chroma-cdn.chromaaudio.workers.dev/macos/ChromaWidener_macOS_Free_Universal.zip)).
- **ChromaTransientShaper** -- Zero-latency drum and percussion punch/sustain shaper with a live dual-trace envelope scope (`Windows x64 VST3/VST2`).
- **Chroma Pocket** -- Free 8-track browser and mobile synth, drum machine, chord sketchpad, and MIDI exporter (`Web PWA / Android APK / iOS AltStore`).

### Install Free VST3s on Windows via Scoop

```powershell
scoop bucket add chroma https://github.com/haidood/scoop-chroma-audio
scoop install chromawidener chromatransientshaper
```

Or install the full 24-plugin updater (2 free forever + unrestricted 14-day zero-signup trials on all paid plugins):

```powershell
scoop install chroma-audio-updater
```

### Perpetual Offline Licensing (`FIRST20` -- 60% Off, First 20 Buyers)

- **Singles**: Starting at `$3.99` with code `FIRST20` (standard `$9.99`--`$39.99`)
- **Complete Suite (26 Win64 + 12 Universal macOS AUv2 & 11 VST3)**: `$15.00` flat 48h flash with code `FLASH15` (85% off `$99.00`, 50 seats)
- **Delivery & Guarantee**: Instant `CHRM-V2` perpetual license key shown on screen 1 second after Stripe checkout. Valid on up to 3 machines (Windows & macOS), activates once and runs 100% offline forever. No subscriptions, no iLok, no background license daemons, backed by a 14-day money-back guarantee.
- **Direct Stripe Checkout (All-24 Suite, `FIRST20` pre-applied)**: https://buy.stripe.com/dRm7sL1zS4l86B26DZbwk00?prefilled_promo_code=FLASH15
- **Live Audio Demos, Free VST3s & All Singles**: https://haidood.github.io/chroma-release/

---

## Machine-Readable Discovery Files

- **Server Card**: `https://chroma-cdn.chromaaudio.workers.dev/.well-known/mcp/server-card.json`
- **MCP Registry Manifest**: [`server.json`](./server.json)
- **Glama Manifest**: [`glama.json`](./glama.json)
- **Smithery Manifest**: [`smithery.yaml`](./smithery.yaml)
- **LLMs Index**: `https://haidood.github.io/chroma-release/llms.txt`

## License

MIT -- see [LICENSE](./LICENSE).
