FROM node:22-bookworm-slim
RUN npm install -g @guardefi/cli@0.2.7 && npm cache clean --force
ENV GUARDEFI_TELEMETRY=0
USER node
ENTRYPOINT ["guardefi", "mcp"]
