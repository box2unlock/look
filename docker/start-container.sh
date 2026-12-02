#!/usr/bin/env bash

set -e

echo "Running start-container script..."

cd /app

# install dependencies on first start, or when package-lock.json changed since the last install
if [ ! -f node_modules/.package-lock.json ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
    echo "Installing npm dependencies..."
    npm ci
fi

# sass watch + browser-sync on port 80
exec npm run dev
