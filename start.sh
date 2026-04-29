#!/bin/bash

# Configuration
DB_NAME="btbs_db"
DB_USER="postgres"
PGPASSWORD=${BTBS_DB_PASSWORD:-231106}

# Set up local Node runtime if available
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NODE_RUNTIME_BIN="$SCRIPT_DIR/node_runtime/bin"
if [ -d "$NODE_RUNTIME_BIN" ]; then
  export PATH="$NODE_RUNTIME_BIN:$PATH"
fi

echo "🚀 Starting BTBS Project Initialization..."

# 0. Cleanup: Kill any processes running on the required ports
echo "🧹 Cleaning up existing processes on ports 3001 and 5173..."
fuser -k 3001/tcp 5173/tcp 2>/dev/null || true

# 1. Install Dependencies if missing
if [ ! -d "node_modules" ]; then
  echo "📦 Installing root dependencies..."
  npm install
fi

if [ ! -d "backend/node_modules" ]; then
  echo "📦 Installing backend dependencies..."
  cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
  echo "📦 Installing frontend dependencies..."
  cd frontend && npm install && cd ..
fi

# 2. Check Database
echo "🔍 Checking database..."
if ! PGPASSWORD=$PGPASSWORD psql -U $DB_USER -h localhost -lqt | cut -d \| -f 1 | grep -qw "$DB_NAME"; then
  echo "⚠️ Database '$DB_NAME' not found. Setting it up..."
  npm run db:setup
else
  echo "✅ Database found."
fi

# 3. Start the application
echo "🌟 Launching both Frontend and Backend..."
npm start
