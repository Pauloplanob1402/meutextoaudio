FROM denoland/deno:bin AS deno
FROM node:22-slim
COPY --from=deno /deno /usr/local/bin/deno
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg python3 python3-pip ca-certificates && rm -rf /var/lib/apt/lists/*
# Para atualizar o yt-dlp: docker build --no-cache
RUN pip install --break-system-packages -U "yt-dlp[default]"
WORKDIR /app
COPY server.mjs .
USER node
EXPOSE 8080
CMD ["node", "server.mjs"]
