#!/bin/bash

# Test Local Development Setup
# This script tests if both services are running and communicating properly

echo "🧪 Testing PathGen Local Development Setup"
echo "=========================================="

# Test 1: Check if Discord Bot is running
echo "1. Testing Discord Bot (port 3000)..."
if curl -s http://localhost:3000/health > /dev/null 2>&1; then
    echo "✅ Discord Bot is running on port 3000"
    
    # Get health check response
    echo "   Health check response:"
    curl -s http://localhost:3000/health | jq '.' 2>/dev/null || curl -s http://localhost:3000/health
    echo ""
else
    echo "❌ Discord Bot is not running on port 3000"
    echo "   Start it with: npm start"
    echo ""
fi

# Test 2: Check if PathGen API is running
echo "2. Testing PathGen API (port 3001)..."
if curl -s http://localhost:3001/health > /dev/null 2>&1; then
    echo "✅ PathGen API is running on port 3001"
else
    echo "❌ PathGen API is not running on port 3001"
    echo "   Start it with: npm run dev (in your PathGen website directory)"
    echo ""
fi

# Test 3: Test Discord Bot API endpoint
echo "3. Testing Discord Bot API endpoint..."
if curl -s -X POST http://localhost:3000/api/discord \
    -H "Content-Type: application/json" \
    -d '{"command": "tournaments"}' > /dev/null 2>&1; then
    echo "✅ Discord Bot API endpoint is responding"
    
    # Get tournaments response
    echo "   Tournaments response:"
    curl -s -X POST http://localhost:3000/api/discord \
        -H "Content-Type: application/json" \
        -d '{"command": "tournaments"}' | jq '.success, .type, .tournaments | length' 2>/dev/null || \
    curl -s -X POST http://localhost:3000/api/discord \
        -H "Content-Type: application/json" \
        -d '{"command": "tournaments"}' | head -c 200
    echo ""
else
    echo "❌ Discord Bot API endpoint is not responding"
    echo ""
fi

# Test 4: Test tournament signup
echo "4. Testing tournament signup..."
SIGNUP_RESPONSE=$(curl -s -X POST http://localhost:3000/api/discord \
    -H "Content-Type: application/json" \
    -d '{
        "command": "signup",
        "playerId": "TestPlayer",
        "tournamentId": "tournament_20250927",
        "epicUsername": "TestPlayer",
        "platform": "pc"
    }')

if echo "$SIGNUP_RESPONSE" | grep -q '"success":true'; then
    echo "✅ Tournament signup is working"
    echo "   Signup response:"
    echo "$SIGNUP_RESPONSE" | jq '.success, .type, .message' 2>/dev/null || echo "$SIGNUP_RESPONSE" | head -c 200
    echo ""
else
    echo "❌ Tournament signup is not working"
    echo "   Response: $SIGNUP_RESPONSE"
    echo ""
fi

# Test 5: Test mytournaments command
echo "5. Testing mytournaments command..."
MYTOURNAMENTS_RESPONSE=$(curl -s -X POST http://localhost:3000/api/discord \
    -H "Content-Type: application/json" \
    -d '{"command": "mytournaments", "playerId": "TestPlayer"}')

if echo "$MYTOURNAMENTS_RESPONSE" | grep -q '"success":true'; then
    echo "✅ My tournaments command is working"
    echo "   Response:"
    echo "$MYTOURNAMENTS_RESPONSE" | jq '.success, .type, .registrations | length' 2>/dev/null || echo "$MYTOURNAMENTS_RESPONSE" | head -c 200
    echo ""
else
    echo "❌ My tournaments command is not working"
    echo "   Response: $MYTOURNAMENTS_RESPONSE"
    echo ""
fi

echo "=========================================="
echo "🏁 Local Development Setup Test Complete"
echo ""
echo "If all tests passed, your local development environment is ready!"
echo "You can now:"
echo "1. Use Discord bot commands in your server"
echo "2. Test tournament signups"
echo "3. Develop new features"
echo ""
echo "Discord Bot: http://localhost:3000"
echo "PathGen API: http://localhost:3001"
