#!/bin/bash
set -e

echo "Starting llmexpert.io Landing Page..."
echo "Environment:"
echo "  API_URL: ${API_URL}"
echo "  CORS_ORIGIN: ${CORS_ORIGIN}"
echo "  CLOUD_FUNCTION_URL: ${CLOUD_FUNCTION_URL}"

# Inject CLOUD_FUNCTION_URL into nginx config template
# Whitelist prevents envsubst from erasing nginx's own $variables ($uri, $host, $proxy_host, etc.)
envsubst '${CLOUD_FUNCTION_URL}' < /app/nginx.conf > /etc/nginx/conf.d/default.conf

# Execute the main command (nginx)
exec "$@"
