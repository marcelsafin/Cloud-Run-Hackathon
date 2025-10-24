# Copyright 2025 Marcel Safin
# SPDX-License-Identifier: Apache-2.0

# Multi-stage build for GPU Inference service
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build

# Production stage with GPU support
FROM node:20-alpine

WORKDIR /app

# Install GPU-related dependencies (if needed)
# For NVIDIA L4, Cloud Run handles GPU drivers

# Copy built assets and production dependencies
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm ci --only=production

# Set production environment
ENV NODE_ENV=production
ENV PORT=8082
ENV GPU_TYPE=NVIDIA_L4

# Expose Cloud Run port
EXPOSE 8082

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8082/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start GPU inference service
CMD ["node", "dist/index.js"]
