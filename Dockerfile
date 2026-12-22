# The package.json files of the root and the npm workspaces, so npm ci can
# link the workspaces. Only these files reach the next stage, so the install
# layer stays cached until one of them changes
FROM node:24-slim AS manifests
WORKDIR /app
COPY . .
RUN find . -type f ! -name package.json ! -name package-lock.json -delete \
  && find . -type d -empty -delete

FROM node:24-slim

# Install basic utilities
RUN apt-get update && apt-get install -y --no-install-recommends git && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy package files
COPY --from=manifests /app ./

# Install dependencies, without npm's audit, which takes longer than the install
RUN npm ci --no-audit

# Install Playwright browsers and system dependencies
RUN npx playwright install --with-deps

# Copy the rest of the application
COPY . .

# Expose ports for all services
EXPOSE 3000 4400 4200

# Default command (can be overridden by docker-compose)
CMD ["npm", "run", "serve"]
