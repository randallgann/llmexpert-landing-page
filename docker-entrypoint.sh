#!/bin/bash
set -e

echo "Starting llmexpert.io Landing Page..."
echo "Environment:"
echo "  API_URL: ${API_URL}"
echo "  CORS_ORIGIN: ${CORS_ORIGIN}"

# Copy nginx config to the correct location
cp /app/nginx.conf /etc/nginx/conf.d/default.conf

# Execute the main command (nginx)
exec "$@"
