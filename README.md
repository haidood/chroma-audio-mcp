# Chroma Audio MCP Server

Official Model Context Protocol (MCP) server and zero-dependency Node.js stdio bridge for **Chroma Audio**: 25 native Win64 VST3/VST2 plugins plus 12 Universal macOS AUv2 and 11 Universal macOS VST3 plugins (Apple Silicon M1-M4 and Intel, 12/12 `auval -v` and 47/47 Steinberg VST 3.8.1 validated). Compiled in native C++ with 5 free forever plugins (`$0`) plus Chroma Pocket, 4 free CC0 sample/MIDI/IR/template packs, 3 free browser studio tools, Homebrew and Scoop package managers, the Indie Mix Pack (`$5` one-time), a `$10` Indie-to-Suite Upgrade, the Complete Suite (`$15` one-time), unrestricted 14-day zero-signup trials, and zero iLok.

- **Remote Streamable HTTP Endpoint**: `https://chromaaudiosuite.com/mcp` (public, read-only, zero auth required, 8 tools, 3 resources)
- **GitHub Releases**: [Win64 `v2026.12.26`](https://github.com/haidood/chroma-release/releases/tag/v2026.12.26) | [macOS `v2026.12.28-macos`](https://github.com/haidood/chroma-release/releases/tag/v2026.12.28-macos)
- **Package Managers**: [Homebrew Tap (`haidood/homebrew-chroma-audio`)](https://github.com/haidood/homebrew-chroma-audio) | [Scoop Bucket (`haidood/scoop-chroma-audio`)](https://github.com/haidood/scoop-chroma-audio)
- **5 Free Forever Plugins + Chroma Pocket (`$0`)**: [Free VST3 and AU Hub](https://haidood.github.io/chroma-release/free-vst-plugins/) | [Chroma Pocket Browser/Mobile Studio](https://haidood.github.io/chroma-release/pocket/)
- **4 Free CC0 Packs (`$0`)**: [50 Free MIDI (`/packs/midi`)](https://chromaaudiosuite.com/packs/midi) | [45 Free Drums (`/packs/drums`)](https://chromaaudiosuite.com/packs/drums) | [16 Studio IRs (`/packs/irs`)](https://chromaaudiosuite.com/packs/irs) | [DAW Templates (`/packs/templates`)](https://chromaaudiosuite.com/packs/templates)
- **3 Free Browser Tools (`$0`)**: [Mix Doctor (`/tools/mix-doctor/`)](https://haidood.github.io/chroma-release/tools/mix-doctor/) | [Studio Calc (`/tools/studio-calc/`)](https://haidood.github.io/chroma-release/tools/studio-calc/) | [7-Genre A/B Matrix (`/tools/ab-matrix/`)](https://haidood.github.io/chroma-release/tools/ab-matrix/)
- **Browser DSP Bench (`/demo`) and BandLab 2027 Hub (`/bandlab`)**: [WebAudio DSP Bench (`/demo`)](https://chromaaudiosuite.com/demo) | [BandLab 2027 Migration Hub (`/bandlab`)](https://chromaaudiosuite.com/bandlab)
- **Universal macOS AUv2 + VST3 Downloads (`v2026.12.28-macos`)**: [12 AUv2 Suite](https://chromaaudiosuite.com/download/macosau) | [11 VST3 Suite](https://chromaaudiosuite.com/download/macosvst3) | [Free macOS ChromaWidener](https://chromaaudiosuite.com/download/macoswidener)
- **Pricing (`$0 / $5 / $10 / $15`)**: [Free Forever (`$0`)](https://haidood.github.io/chroma-release/free-vst-plugins/) | [Indie Mix Pack (`$5`)](https://chromaaudiosuite.com/buy?sku=CHRM-SUPPORTER-5) | [Upgrade to Complete Suite (`$10`)](https://chromaaudiosuite.com/buy?sku=CHRM-UPGRADE-10) | [Complete Suite (`$15`)](https://chromaaudiosuite.com/buy) | [Free Holiday Pass (Through Jan 5)](https://chromaaudiosuite.com/xmas)
- **Press Kit, Showcase and Community**: [Full Catalog and Demos](https://haidood.github.io/chroma-release/) | [Press Hub](https://haidood.github.io/chroma-release/press/) | [32s C++ DSP Video](https://chromaaudiosuite.com/assets/videos/ChromaAudio_Suite_Showcase_16x9.mp4) | [Chroma Audio Discord](https://discord.gg/PkSZBJ6uTU)

## Glama MCP Directory

[![haidood/chroma-audio-mcp MCP server](https://glama.ai/mcp/servers/haidood/chroma-audio-mcp/badges/score.svg)](https://glama.ai/mcp/servers/haidood/chroma-audio-mcp)
[![Chroma Audio MCP connector](https://glama.ai/mcp/connectors/io.github.haidood/chroma-audio-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.haidood/chroma-audio-mcp)

Try Chroma Audio MCP online before installing:
- Browse all 8 tool schemas and inspect the live quality score on the [Glama MCP Server listing](https://glama.ai/mcp/servers/haidood/chroma-audio-mcp) or the [Glama Remote MCP Connector listing](https://glama.ai/mcp/connectors/io.github.haidood/chroma-audio-mcp).
- Test live read-only tool calls directly in your browser using the [Glama MCP Inspector](https://glama.ai/mcp/inspector).

## Instant Remote Setup (Zero Install)

Connect any Streamable HTTP-capable MCP client directly to `https://chromaaudiosuite.com/mcp` with no API keys or login.

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "chroma-audio": {
      "url": "https://chromaaudiosuite.com/mcp"
    }
  }
}
```

### Antigravity (`mcp_config.json`)

```json
{
  "mcpServers": {
    "chroma-audio": {
      "serverUrl": "https://chromaaudiosuite.com/mcp"
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json` or `manifest.json`)

This repository includes a Claude Desktop Extension manifest ([`manifest.json`](./manifest.json), MCPB `0.3` schema) alongside the zero-dependency local stdio bridge. You can also connect via `claude_desktop_config.json`:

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

`bin/chroma-audio-mcp.mjs` is a zero-dependency Node 18+ JSON-RPC 2.0 stdio bridge that forwards newline-delimited MCP requests directly to the Cloudflare Workers Streamable HTTP endpoint (`https://chromaaudiosuite.com/mcp`).

### Quick Local Smoke Test

```bash
printf '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"smoke","version":"1.2.0"}}}
{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}
' | node ./bin/chroma-audio-mcp.mjs
```

### Environment Configuration

- `CHROMA_MCP_URL`: Override the upstream Streamable HTTP URL (default: `https://chromaaudiosuite.com/mcp`).
- `CHROMA_MCP_DEBUG=1`: Write bridge diagnostics to `stderr` while keeping `stdout` strictly valid JSON-RPC.

## Available MCP Tools (8)

All 8 tools are public, read-only, and idempotent (`readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`).

| Tool | Parameters | Description |
| - | - | - |
| `search_chroma_plugins` | `query?` (string), `free_only?` (boolean), `max_price_usd?` (number) | Search all 25 native Win64 VST3/VST2 and 12 Universal macOS AU/11 VST3 Chroma Audio plugins by name, DSP role, price ceiling, or free-forever status (supports English, Chinese, Japanese, and Spanish terms). |
| `recommend_plugin_chain` | `goal` (string, required) | Build a curated Chroma Audio plugin chain for a specific production goal (vocals, drums, mastering, bass/808, synths, free starter). |
| `calculate_bundle_quote` | `plugins` (string[], required) | Calculate exact cost of selected Chroma Audio plugins and compare options against the `$5` Indie Mix Pack, `$10` Suite Upgrade, and `$15` Complete Suite (25 Win64 + 12 macOS AU / 11 VST3, offline perpetual keys, zero subscription). |
| `get_free_downloads` | none | Get direct Cloudflare R2 CDN links for the 5 free forever plugins (`$0`), Universal macOS AU/VST3 suites, Chroma Pocket free phone/browser groovebox, Browser DSP Bench (`/demo`), and BandLab 2027 Migration Hub (`/bandlab`). |
| `get_verification_proofs` | none | Get SHA-256 checksums and byte sizes for every unsigned indie R2 binary plus direct URLs to Steinberg VST 3.8.1 validator reports and multi-rate Ryzen benchmark JSON. |
| `get_live_traction_stats` | none | Get real-time D1 download counts, unique daily visitors, format breakdown, day-0 telemetry scope, and AI agent query metrics. |
| `get_plugin_details` | `plugin_id` (string, required) | Fetch the complete spec sheet for a single named Chroma Audio plugin including DSP architecture, Win64 and macOS formats, pricing, audio demo URL, and direct download/checkout links. |
| `list_bundles_and_licensing` | none | List all Chroma Audio licensing tiers: 5 free forever plugins (`$0`) plus Chroma Pocket and 4 CC0 packs, the `$5` one-time Indie Mix Pack, the `$10` Upgrade to Complete Suite, the `$15` one-time Complete Suite, the Free Holiday Pass through Jan 5, and the January 22, 2027 BandLab Studio migration resources. |

## Available MCP Resources (3)

| URI | MIME Type | Contents |
| - | - | - |
| `chroma://catalog` | `application/json` | Full structured JSON catalog of all 25 native Win64 VST3/VST2 and 12 Universal macOS AUv2 / 11 VST3 Chroma Audio plugins, categories, presets, and links. |
| `chroma://checksums` | `application/json` | SHA-256 checksums, byte lengths, and Steinberg VST 3.8.1 validator evidence for unsigned indie binaries. |
| `chroma://llms` | `text/markdown` | Concise `llms.txt` markdown index for AI coding and discovery agents. |

## Quick Plugin Install via Homebrew and Scoop

### Install on macOS via Homebrew Tap (`haidood/homebrew-chroma-audio`)

Official Homebrew Cask tap for Apple Silicon (M1-M4 `arm64`) and Intel (`x86_64`) Universal binaries: https://github.com/haidood/homebrew-chroma-audio

```bash
brew tap haidood/chroma-audio
brew install --cask --no-quarantine chroma-widener
```

Install the full Universal macOS Audio Unit v2 suite (12 `.component` plugins) or VST3 suite (11 `.vst3` plugins), then refresh Logic Pro / GarageBand AU cache if needed:

```bash
brew install --cask --no-quarantine chroma-audio-au-suite
brew install --cask --no-quarantine chroma-audio-vst3-suite
killall -9 AudioComponentRegistrar
```

### Install on Windows via Scoop Bucket (`haidood/scoop-chroma-audio`)

Official Scoop bucket for native 64-bit Windows VST3/VST2 plugins: https://github.com/haidood/scoop-chroma-audio

```powershell
scoop bucket add chroma https://github.com/haidood/scoop-chroma-audio
scoop install chromawidener chromatransientshaper chromashave chromamirror chroma27
```

Or install the full suite installer and updater (5 free forever plugins plus unrestricted 14-day zero-signup trials on paid plugins, synced with [GitHub Release `v2026.12.26`](https://github.com/haidood/chroma-release/releases/tag/v2026.12.26)):

```powershell
scoop install chroma-audio-updater
```

## Free Plugins, 4 CC0 Packs, 3 Browser Tools and Licensing

### Permanently Free (`$0` Forever, Zero Signup)

- **5 Free Forever Desktop Plugins (`$0`)**: `ChromaWidener` (Win64 VST3/VST2 and Universal macOS AUv2/VST3 via [macOS download](https://chromaaudiosuite.com/download/macoswidener)), `ChromaTransientShaper`, `ChromaShave` (Win64 + macOS), `ChromaMirror`, and `Chroma27` ([Free VST3 and AU Hub](https://haidood.github.io/chroma-release/free-vst-plugins/)).
- **Chroma Pocket**: Free 8-track browser and mobile synth, drum machine, and DAW MIDI exporter with zero login and zero ads ([Web PWA / Android APK / iOS AltStore](https://haidood.github.io/chroma-release/pocket/)).
- **4 Free CC0 Studio Packs (`$0`, direct ZIP downloads)**:
  - **50 Free MIDI Starter Pack**: https://chromaaudiosuite.com/packs/midi
  - **45 Compiled Drum Kit WAVs**: https://chromaaudiosuite.com/packs/drums
  - **16 Free Studio Impulse Responses (IRs)**: https://chromaaudiosuite.com/packs/irs
  - **DAW Routing Templates**: https://chromaaudiosuite.com/packs/templates
- **3 Free Browser Studio Tools (`$0`, client-side, zero upload)**:
  - **Mix Doctor (LUFS and Phase Analyzer)**: https://haidood.github.io/chroma-release/tools/mix-doctor/
  - **Studio Calc (BPM Delay and 808 Hz Calculator)**: https://haidood.github.io/chroma-release/tools/studio-calc/
  - **7-Genre A/B Matrix**: https://haidood.github.io/chroma-release/tools/ab-matrix/
- **Browser DSP Bench (`/demo`)**: Drop local WAV or MP3 files into the browser to audition WebAudio DSP processing with zero file upload ([Open `/demo`](https://chromaaudiosuite.com/demo)).
- **BandLab 2027 Migration Hub (`/bandlab`)**: Free cloud-to-local migration checklist, offline DAW alternatives, and zero-signup plugin downloads ([Open `/bandlab`](https://chromaaudiosuite.com/bandlab)).

### Perpetual Offline Licensing (`$0 / $5 / $10 / $15`)

All paid tiers use perpetual offline `CHRM-V2` keys valid on up to 3 Windows or macOS workstations, with zero subscriptions, zero iLok, unrestricted 14-day zero-signup trials, and a 14-day money-back guarantee. Binaries are unsigned indie C++ builds with published SHA-256 checksums at `https://chromaaudiosuite.com/checksums.json`.

- **Free Forever (`$0`)**: 5 native desktop plugins (`ChromaWidener`, `ChromaTransientShaper`, `ChromaShave`, `ChromaMirror`, `Chroma27`) + Chroma Pocket + 4 CC0 packs + 3 browser tools: https://haidood.github.io/chroma-release/free-vst-plugins/
- **Indie Mix Pack (`$5` one-time)**: `ChromaComp` + `ChromaDelay` + `ChromaVerb` + 15.97 MB Holiday WAV/MIDI Pack ([24s A/B audio demo](https://chromaaudiosuite.com/stems/indie_mix_pack_ab_demo.mp3)): https://chromaaudiosuite.com/buy?sku=CHRM-SUPPORTER-5
- **Upgrade to Complete Suite (`$10` one-time)**: Upgrade from the `$5` Indie Mix Pack to unlock the full suite for the `$10` difference: https://chromaaudiosuite.com/buy?sku=CHRM-UPGRADE-10
- **Complete Suite (`$15` one-time)**: All 25 native Win64 VST3/VST2 plugins plus 12 Universal macOS AUv2 and 11 Universal macOS VST3 plugins: https://chromaaudiosuite.com/buy
- **Free Holiday Pass (Through Jan 5)**: Full suite access through January 5, 2027 with no card required: https://chromaaudiosuite.com/xmas
- **Live Audio Demos, Free Downloads and Full Catalog**: https://haidood.github.io/chroma-release/

## Machine-Readable Discovery Files

- **Server Card**: `https://chromaaudiosuite.com/.well-known/mcp/server-card.json`
- **MCP Registry Manifest**: [`server.json`](./server.json)
- **Claude Desktop Extension Manifest (MCPB 0.3)**: [`manifest.json`](./manifest.json)
- **Claude Code Plugin Manifest**: [`.claude-plugin/plugin.json`](./.claude-plugin/plugin.json)
- **Gemini CLI Extension Manifest**: [`gemini-extension.json`](./gemini-extension.json)
- **Glama Manifest**: [`glama.json`](./glama.json)
- **Smithery Manifest**: [`smithery.yaml`](./smithery.yaml)
- **LLMs Index**: `https://haidood.github.io/chroma-release/llms.txt`

## License

MIT. See [LICENSE](./LICENSE).

## v1.3.0 Studio Tools & Official Winget

- `studio_bpm_and_key_math`: Exact delay times (ms), LFO sync rates (Hz), bus compressor release timing, reverb decay windows, and tuned 808/sub fundamental frequencies (Hz) for any BPM and key.
- `get_live_audio_demos_and_mix_lab`: Live Before/After studio demos, full-length masters, Midnight 2027 CC0 pack, and zero-upload Mix Lab (`https://mixlab.chromaaudiosuite.com/`).
- Official Microsoft Winget: `winget install ChromaAudio.ChromaAudioSuite`
- Verified live in Cloudflare AI Playground (`https://playground.ai.cloudflare.com/models` -> Custom MCP -> `https://chromaaudiosuite.com/mcp`).

## v1.4.0 Chroma Architect & C++ VST Auditor

- `audit_vst_cpp_snippet`: Sandboxed static analyzer for C++ VST2/VST3 snippets catching audio-thread heap allocations, mutexes/I/O, `effClose` `delete effect` crashes, `GdiplusShutdown` loader-lock deadlocks, `SW_MINIMIZE` Ableton MDI breaks, raw chunk `sscanf`/`strchr` UB, and per-frame GDI+ allocations.
- `get_chroma_dsp_playbook`: Structured C++ VST2/VST3 DSP, ADAA/Regalia-Mitra/FDN math, BIBO feedback bounds, and double-buffered GUI invariants.
