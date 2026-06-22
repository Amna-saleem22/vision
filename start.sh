#!/bin/bash

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"

# Start MongoDB
mkdir -p /home/runner/data/mongodb
mongod --dbpath /home/runner/data/mongodb --logpath /home/runner/data/mongodb/mongod.log --fork --quiet

echo "MongoDB started"

# Start Backend
cd "$ROOT_DIR/hotelbackend" && node index.js &
BACKEND_PID=$!
echo "Backend started with PID $BACKEND_PID"

# Wait for backend to be ready
sleep 3

# Start Frontend
cd "$ROOT_DIR/hotelfrontend" && PORT=5000 HOST=0.0.0.0 BROWSER=none npm start
