FROM node:22-alpine

WORKDIR /app
COPY package.json server.json manifest.json glama.json smithery.yaml LICENSE README.md ./
COPY bin/ ./bin/

ENTRYPOINT ["node", "/app/bin/chroma-audio-mcp.mjs"]
