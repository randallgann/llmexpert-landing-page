# Multi-stage build for llmexpert.io Landing Page (Next.js)

# Build stage
FROM node:20-alpine AS build

WORKDIR /app

# Install pnpm — pin a version compatible with node:20-alpine + lockfileVersion 9.0.
# (pnpm@latest pulled 11.x which crashes on node 20 with ERR_UNKNOWN_BUILTIN_MODULE.)
RUN corepack enable && corepack prepare pnpm@10.28.2 --activate

# Copy package files and install dependencies
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Demo sample-channel widget IDs — NEXT_PUBLIC_* must be present at build time
# because Next.js statically inlines them into the exported client bundle.
ARG NEXT_PUBLIC_DEMO_WIDGET_FREECODECAMP
ARG NEXT_PUBLIC_DEMO_WIDGET_CRASHCOURSE
ARG NEXT_PUBLIC_DEMO_WIDGET_3BLUE1BROWN
ARG NEXT_PUBLIC_DEMO_WIDGET_LEX_FRIDMAN
ENV NEXT_PUBLIC_DEMO_WIDGET_FREECODECAMP=$NEXT_PUBLIC_DEMO_WIDGET_FREECODECAMP \
    NEXT_PUBLIC_DEMO_WIDGET_CRASHCOURSE=$NEXT_PUBLIC_DEMO_WIDGET_CRASHCOURSE \
    NEXT_PUBLIC_DEMO_WIDGET_3BLUE1BROWN=$NEXT_PUBLIC_DEMO_WIDGET_3BLUE1BROWN \
    NEXT_PUBLIC_DEMO_WIDGET_LEX_FRIDMAN=$NEXT_PUBLIC_DEMO_WIDGET_LEX_FRIDMAN

# Build Next.js app (static export)
RUN pnpm build

# Production stage
FROM nginx:alpine

# Copy built static files from build stage
COPY --from=build /app/out /usr/share/nginx/html

# Install tools needed for entrypoint
RUN apk add --no-cache bash

# Copy nginx config and entrypoint script
WORKDIR /app
COPY nginx.conf .
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Set default environment variables
ENV API_URL="http://api-service:3001"
ENV CORS_ORIGIN="*"
ENV CLOUD_FUNCTION_URL="https://placeholder.run.app"

# Use our custom entrypoint script
ENTRYPOINT ["/docker-entrypoint.sh"]
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
