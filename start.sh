#!/bin/sh

echo "Starting backend..."
uvicorn api.main:app --host 0.0.0.0 --port 8000 &

echo "Starting frontend..."
cd frontend && npm run dev -- --host 0.0.0.0