# 🏠 Local Development Setup

## 🚀 **Running Both Services Locally**

### **Port Configuration:**
- **Discord Bot**: `http://localhost:3000`
- **PathGen Website/API**: `http://localhost:3001`

## 📋 **Setup Steps**

### **1. Discord Bot Setup (Port 3000)**

**Start the Discord Bot:**
```bash
cd "/Users/aidenbender/Desktop/PathGen DC BOT"
npm start
```

**Bot will be available at:**
- **API Endpoint**: `http://localhost:3000/api/discord`
- **Health Check**: `http://localhost:3000/health`

### **2. PathGen Website/API Setup (Port 3001)**

**Start your PathGen website/API:**
```bash
cd "/path/to/your/pathgen/website"
npm run dev
# or
npm start
```

**Website/API will be available at:**
- **Website**: `http://localhost:3001`
- **API**: `http://localhost:3001/api`

## 🔧 **Environment Configuration**

### **Discord Bot (.env):**
```env
# Discord Bot Configuration
PORT=3000
DISCORD_BOT_TOKEN=your_discord_bot_token_here
DISCORD_CLIENT_ID=1419510308916957234

# PathGen API Configuration (Points to local API)
PATHGEN_API_URL=http://localhost:3001
PATHGEN_API_KEY=your_pathgen_api_key_here

# Other configurations...
```

### **PathGen Website/API (.env):**
```env
# Website/API Configuration
PORT=3001
NEXTAUTH_URL=http://localhost:3001
NEXT_PUBLIC_BASE_URL=http://localhost:3001

# Epic Games OAuth (Local)
EPIC_REDIRECT_URI=http://localhost:3001/auth/callback
NEXT_PUBLIC_EPIC_REDIRECT_URI=http://localhost:3001/auth/callback

# Other configurations...
```

## 🧪 **Testing the Integration**

### **1. Test Discord Bot Health:**
```bash
curl http://localhost:3000/health
```

**Expected Response:**
```json
{
  "success": true,
  "message": "PathGen Discord Bot Backend is running",
  "pathgenApi": {
    "status": "connected",
    "apiUrl": "http://localhost:3001"
  }
}
```

### **2. Test Tournament Commands:**
```bash
# View tournaments
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{"command": "tournaments"}'

# Sign up for tournament
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{
    "command": "signup",
    "playerId": "TestPlayer",
    "tournamentId": "tournament_20250927",
    "epicUsername": "TestPlayer",
    "platform": "pc"
  }'
```

### **3. Test PathGen API Integration:**
```bash
# Test if PathGen API is responding
curl http://localhost:3001/api/health
# or
curl http://localhost:3001/api/tournaments
```

## 🔄 **Data Flow**

```
Discord Bot (3000) ←→ PathGen API (3001) ←→ Database
       ↓
   Discord Server
```

### **Request Flow:**
1. **Discord User** uses bot command
2. **Discord Bot** (port 3000) receives command
3. **Bot** calls **PathGen API** (port 3001)
4. **PathGen API** processes request and returns data
5. **Bot** formats response for Discord
6. **Discord** displays rich embed to user

## 🛠️ **Development Workflow**

### **Starting Both Services:**

**Terminal 1 - Discord Bot:**
```bash
cd "/Users/aidenbender/Desktop/PathGen DC BOT"
npm start
```

**Terminal 2 - PathGen Website/API:**
```bash
cd "/path/to/your/pathgen/website"
npm run dev
```

### **Hot Reloading:**
- **Discord Bot**: Use `npm run dev` for auto-restart
- **PathGen Website**: Use `npm run dev` for hot reloading

## 🔍 **Debugging**

### **Check if Both Services are Running:**
```bash
# Check Discord Bot
curl http://localhost:3000/health

# Check PathGen API
curl http://localhost:3001/api/health
```

### **View Logs:**
- **Discord Bot**: Check terminal output
- **PathGen API**: Check terminal output or logs

### **Common Issues:**

**1. Port Already in Use:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

**2. API Connection Failed:**
- Ensure PathGen API is running on port 3001
- Check `PATHGEN_API_URL` in Discord bot `.env`
- Verify API endpoints are accessible

**3. CORS Issues:**
- Add CORS configuration to PathGen API
- Allow requests from `http://localhost:3000`

## 📱 **Discord Bot Commands**

### **Available Commands:**
- `/tournaments` - View available tournaments
- `/signup [tournamentId]` - Register for tournament
- `/mytournaments [playerId]` - View your registrations
- `/stats [playerId]` - Get player stats
- `/predict [teamId]` - Get team predictions
- `/fantasy [playerId]` - View fantasy leaderboards
- `/draft [draftId]` - View draft information

### **Testing Commands:**
```bash
# Test each command
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{"command": "tournaments"}'
```

## 🚀 **Production Deployment**

When ready for production:

1. **Update URLs** from `localhost` to your domain
2. **Configure environment variables** for production
3. **Set up proper CORS** policies
4. **Configure SSL/HTTPS** for security
5. **Set up monitoring** and logging

## ✅ **Ready to Develop!**

Your local development environment is now configured:

- ✅ **Discord Bot** on port 3000
- ✅ **PathGen API** on port 3001
- ✅ **Local integration** working
- ✅ **Tournament system** functional
- ✅ **Hot reloading** enabled

**Start both services and begin developing!** 🎮
