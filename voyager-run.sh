#!/bin/bash

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NODE_RUNTIME_BIN="$SCRIPT_DIR/node_runtime/bin"

if [ ! -d "$NODE_RUNTIME_BIN" ]; then
    echo "Error: local node_runtime not found at $NODE_RUNTIME_BIN"
    exit 1
fi

# Prepend local node to PATH
export PATH="$NODE_RUNTIME_BIN:$PATH"

# Log versions
NODE_VERSION=$(node -v)
echo "---------------------------------------------------------"
echo "Voyager Elite Runtime Activated"
echo "Local Node: $NODE_VERSION (Safe for Vite 6 / Tailwind 4)"
echo "---------------------------------------------------------"

# Cleanup function to kill background processes
cleanup() {
    echo ""
    echo "Stopping Voyager Elite servers..."
    kill $(jobs -p) 2>/dev/null
    exit
}

trap cleanup SIGINT SIGTERM

# Run command
if [ $# -eq 0 ]; then
    echo "Starting Backend Server (Port 3001)..."
    cd "$SCRIPT_DIR/backend" && npm run start:dev > /dev/null 2>&1 &
    
    echo "Starting Frontend Server..."
    cd "$SCRIPT_DIR/frontend" && npm run dev
else
    "$@"
fi
