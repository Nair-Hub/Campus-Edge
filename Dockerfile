FROM node:20-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    openjdk-17-jdk-headless \
    g++ \
    gcc \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json ./
COPY backend/package.json backend/package-lock.json ./backend/
COPY frontend/package.json frontend/package-lock.json ./frontend/

RUN npm --prefix backend ci --omit=dev && npm --prefix frontend ci

COPY backend ./backend
COPY frontend ./frontend

RUN npm --prefix frontend run build && chown -R node:node /app

USER node

ENV NODE_ENV=production
EXPOSE 5000

CMD ["node", "backend/server.js"]
