# Base image with Node.js 20 on Alpine Linux
FROM node:20-alpine AS base

# Install pnpm version matching the packageManager field in package.json
RUN npm install -g pnpm@10.0.0

WORKDIR /app

# Step 1: Install dependencies first (leverage Docker caching)
FROM base AS deps
# Copy dependency configuration
COPY package.json pnpm-lock.yaml ./

# Install all dependencies (including devDependencies for build)
RUN pnpm install --frozen-lockfile

# Step 2: Build the Next.js application
FROM base AS builder
# Copy node_modules and files from the deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json

# Copy all source files
COPY . .

# Pass API_URL from build-time argument to environment for static routes-manifest compilation
ARG API_URL="http://localhost:3001"
ENV API_URL=$API_URL

# Run the build script (triggers next build)
RUN pnpm build

# Step 3: Run the Next.js production server
FROM base AS runner
WORKDIR /app

# Set production environment variables
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Copy all built assets, configurations, and node_modules from builder
COPY --from=builder /app ./

# Expose port 3000
EXPOSE 3000

# Start Next.js server using pnpm start
CMD ["pnpm", "start"]
