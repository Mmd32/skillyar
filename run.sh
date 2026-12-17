#!/bin/bash
# Skillyar Launcher

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

echo "🚀 Starting Skillyar (اسکیلیار)..."
python3 app.py
