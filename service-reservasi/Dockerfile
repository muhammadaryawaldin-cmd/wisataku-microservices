# Tahap 1: build
FROM node:22-alpine AS builder
RUN apk add --no-cache openssl
WORKDIR /app
COPY package*.json ./
RUN npm config set fetch-retry-maxtimeout 120000 && npm config set fetch-retries 5 && npm ci
COPY . .
RUN npx prisma generate
RUN npm run build

# Tahap 2: runtime
FROM node:22-alpine
RUN apk add --no-cache openssl
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
EXPOSE 5002
CMD ["node", "dist/main"]