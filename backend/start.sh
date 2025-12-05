#!/bin/bash

# Start script for MiniMind Backend

cd "$(dirname "$0")"

# Activate virtual environment
source venv/bin/activate

# Check if backend is already running
if curl -s http://localhost:8000/health > /dev/null 2>&1; then
    echo "Backend is already running on http://localhost:8000"
    exit 0
fi

echo "Starting MiniMind Backend API..."
echo "API will be available at: http://localhost:8000"
echo "API Documentation: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the server
python main.py

