# The room server of the RETE lab (src/room/server), as the Hugging Face Space runs it.
# Build it from the folder `just room-space` stages (_space/), where this file is the Dockerfile.
# The Space sends its traffic to port 7860 and runs the container as UID 1000, the `node` user here.
FROM docker.io/library/node:24-bookworm-slim

ENV NODE_ENV=production HOST=0.0.0.0 PORT=7860
WORKDIR /app
# Optional packages are kept: @y/websocket-server always imports y-leveldb, even with no LevelDB in use.
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --chown=node:node app.mjs main.mjs ./

USER node
EXPOSE 7860
CMD ["node", "main.mjs"]
