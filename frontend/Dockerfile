# Build stage
FROM oven/bun:latest AS builder

WORKDIR /app

# Vite inlines env vars at build time, so the API URL is a build arg, not a
# runtime env var. It is resolved by the browser, so it must be a host-reachable
# address rather than the docker-internal "backend" hostname.
ARG VITE_API_URL=http://localhost:8080
ENV VITE_API_URL=$VITE_API_URL

COPY package.json bun.lock ./

RUN bun install

COPY . .

RUN bun run build

# Runtime stage
FROM oven/bun:latest

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json

RUN bun install --frozen-lockfile

EXPOSE 5173

CMD ["bun", "run", "preview"]
