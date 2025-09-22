#!/bin/bash

# PathGen Local Development Startup Script
# This script helps you start both the Discord Bot and PathGen API locally

echo "🚀 Starting PathGen Local Development Environment"
echo "=================================================="

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Copying from env.example..."
    cp env.example .env
    echo "✅ .env file created. Please update it with your configuration."
    echo ""
    echo "Required updates:"
    echo "- DISCORD_BOT_TOKEN=your_discord_bot_token"
    echo "- DISCORD_GUILD_ID=your_discord_server_id"
    echo "- PATHGEN_API_KEY=your_pathgen_api_key"
    echo ""
    read -p "Press Enter to continue after updating .env file..."
fi

# Check if PathGen API is running
echo "🔍 Checking if PathGen API is running on port 3001..."
if curl -s http://localhost:3001/health > /dev/null 2>&1; then
    echo "✅ PathGen API is already running on port 3001"
else
    echo "⚠️  PathGen API is not running on port 3001"
    echo "Please start your PathGen website/API on port 3001 first:"
    echo "  cd /path/to/your/pathgen/website"
    echo "  npm run dev"
    echo ""
    read -p "Press Enter when PathGen API is running..."
fi

# Start Discord Bot
echo "🤖 Starting Discord Bot on port 3000..."
echo "=================================================="

# Check if port 3000 is available
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Port 3000 is already in use. Stopping existing process..."
    lsof -ti:3000 | xargs kill -9
    sleep 2
fi

# Start the bot
npm start
