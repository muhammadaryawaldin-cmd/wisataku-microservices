# Tahap 1: build
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm config set fetch-retry-maxtimeout 120000 && npm config set fetch-retries 5 && npm ci
COPY . .
RUN npm run build

# Tahap 2: runtime
FROM node:22-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/main"]