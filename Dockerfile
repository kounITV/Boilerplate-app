# Stage 1: Install dependencies
FROM node:20-alpine AS deps

WORKDIR /app

RUN apk add --no-cache tini \
    && npm install -g npm@11.0.0

COPY package*.json ./

RUN npm install --legacy-peer-deps

# Stage 2: Build the application
FROM node:20-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm install ts-loader --save-dev \
    && npm run build

# Stage 3: Production image
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV AUTH_SECRET=80e4e5b50b83c0306e96cd1834e9af413458538fdae2c31a67f687c28b7b223b

# Copy necessary files
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package*.json ./

# Install only production dependencies and clean up cache
RUN npm ci --only=production --legacy-peer-deps --ignore-scripts \
    && npm cache clean --force \
    && rm -rf /var/cache/apk/*
# Expose the application port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
