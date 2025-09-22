# 🚀 Complete PathGen Discord Bot Setup Guide

## 📋 **Your Environment Configuration**

I've integrated all your existing API keys and services into the Discord bot backend. Here's what you have configured:

### 🔥 **Firebase Integration**
- **Project**: `pathgen-a771b`
- **Features**: Player data storage, tournament management, real-time stats
- **Admin SDK**: Configured for server-side operations

### 🎮 **Gaming API Integration**
- **Fortnite API**: Multiple providers for comprehensive stats
- **Epic Games OAuth**: Player authentication and linking
- **Custom Stats**: Fallback system for any player

### 💳 **Stripe Integration**
- **Live Keys**: Configured for tournament entry fees and prizes
- **Webhooks**: Payment processing for tournaments

### 🤖 **AI Integration**
- **OpenAI**: Enhanced player analysis and predictions
- **Smart Recommendations**: AI-powered team compositions

## 🛠️ **Setup Steps**

### **1. Copy Environment File**
```bash
cp env.example .env
```
**✅ Your .env is pre-configured with all your API keys!**

### **2. Install Enhanced Dependencies**
```bash
npm install
```
**New packages added:**
- `firebase-admin` - Firebase integration
- `discord.js` - Discord bot framework
- `axios` - API requests
- `winston` - Advanced logging
- `express-rate-limit` - API protection

### **3. Discord Bot Setup**
**From your Discord Developer Portal:**

**✅ Bot Details:**
- **Application ID**: `1419510308916957234` 
- **Username**: `PathGen Ai`

**⚙️ Required Settings:**
1. **Privileged Gateway Intents** (CRITICAL):
   - ✅ **Message Content Intent** - MUST be enabled
   - ✅ **Server Members Intent** - For member tracking
   - ✅ **Presence Intent** - For user status

2. **Bot Permissions** (`274878057472`):
   - Send Messages, Embed Links, Slash Commands
   - Manage Messages, Add Reactions
   - Use External Emojis

3. **Bot Invite URL**:
   ```
   https://discord.com/api/oauth2/authorize?client_id=1419510308916957234&permissions=274878057472&scope=bot%20applications.commands
   ```

### **4. Discord Server Setup**

**📺 Create These Channels:**
```
🏆 tournament-announcements  # Tournament updates
📊 player-stats             # Stat tracking  
🎯 fantasy-league           # Fantasy scoring
📝 draft-room               # Live drafts
🏅 leaderboards            # Rankings
⚙️ admin-commands           # Bot management
```

**🔗 Create Webhooks:**
1. Go to each channel → Settings → Integrations → Webhooks
2. Create webhook, copy URL
3. Add to your `.env` file

**👥 Create Roles:**
- 🔴 **PathGen Admin** - Full access
- 🟡 **Tournament Organizer** - Tournament management  
- 🟢 **Player** - Basic commands
- 🔵 **Team Captain** - Team management

### **5. Complete .env Configuration**

**🔑 Add these Discord values to your .env:**
```env
# Get these from your Discord server
DISCORD_BOT_TOKEN=your_bot_token_from_discord_developer_portal
DISCORD_GUILD_ID=your_discord_server_id

# Channel IDs (right-click channels → Copy Channel ID)
TOURNAMENT_CHANNEL_ID=123456789
STATS_CHANNEL_ID=123456789
FANTASY_CHANNEL_ID=123456789
DRAFT_CHANNEL_ID=123456789
LEADERBOARD_CHANNEL_ID=123456789
ADMIN_CHANNEL_ID=123456789

# Webhook URLs (from channel webhook creation)
TOURNAMENT_WEBHOOK_URL=https://discord.com/api/webhooks/...
STATS_WEBHOOK_URL=https://discord.com/api/webhooks/...
FANTASY_WEBHOOK_URL=https://discord.com/api/webhooks/...
DRAFT_WEBHOOK_URL=https://discord.com/api/webhooks/...
LEADERBOARD_WEBHOOK_URL=https://discord.com/api/webhooks/...

# Role IDs (right-click roles → Copy Role ID)
ADMIN_ROLE_ID=123456789
TOURNAMENT_ORGANIZER_ROLE_ID=123456789
PLAYER_ROLE_ID=123456789
TEAM_CAPTAIN_ROLE_ID=123456789
```

## 🎯 **Enhanced Features**

### **🔥 Real Player Stats**
- **Automatic Fortnite stats** fetching from multiple APIs
- **Epic Games integration** for player verification
- **Fallback system** for any game/player

### **🤖 AI-Powered Predictions**
- **OpenAI integration** for smart team analysis
- **Advanced win predictions** based on player performance
- **Dynamic fantasy scoring** with AI insights

### **💾 Firebase Backend**
- **Real-time data sync** across all Discord servers
- **Persistent player profiles** with historical stats
- **Tournament history** and leaderboard tracking

### **💳 Tournament Economy**
- **Stripe integration** for entry fees and prizes
- **Automated payouts** for tournament winners
- **Fantasy league** with real money stakes

## 🚀 **Launch Your Bot**

### **1. Start the Backend**
```bash
npm start
# or for development
npm run dev
```

### **2. Test API Endpoints**
```bash
# Test player stats
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{"command": "stats", "playerId": "YourEpicUsername"}'

# Test predictions  
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{"command": "predict", "teamId": "Team Liquid"}'
```

### **3. Invite Bot to Discord**
Use the invite URL above to add PathGen Ai to your server.

### **4. Test Discord Commands**
- `/stats [player]` - Get real Fortnite stats
- `/predict [team]` - AI-powered win predictions  
- `/fantasy` - Fantasy league leaderboards
- `/draft` - Manage fantasy drafts

## 🔧 **Advanced Configuration**

### **🎮 Gaming API Priorities**
1. **FortniteAPI.io** (primary stats)
2. **Fortnite Tracker** (backup stats)
3. **Custom fallback** (demo data)

### **🔐 Security Features**
- **Rate limiting**: 100 requests per 15 minutes
- **JWT authentication** for admin functions
- **Webhook validation** for Discord security
- **Firebase security rules** for data protection

### **📊 Monitoring & Logging**
- **Winston logging** with file rotation
- **Error notifications** via Discord webhooks
- **Performance monitoring** for API calls
- **Daily stats** automatically posted

## 🎯 **Ready to Launch!**

Your PathGen Discord bot now has:

✅ **Real Fortnite stats** from multiple APIs  
✅ **AI-powered predictions** using OpenAI  
✅ **Firebase data persistence**  
✅ **Stripe payment processing**  
✅ **Advanced Discord integration**  
✅ **Comprehensive tournament management**  
✅ **Fantasy league system**  
✅ **Live draft functionality**  

**🚀 Start the server and invite your bot to Discord - you're ready for tournaments!**

## 🆘 **Troubleshooting**

**Bot not responding?**
- Check Message Content Intent is enabled
- Verify bot token in `.env`
- Check bot permissions in Discord

**API errors?**
- Verify all API keys in `.env`
- Check rate limits on gaming APIs
- Monitor logs for specific errors

**Firebase issues?**
- Verify Firebase private key formatting
- Check Firestore security rules
- Ensure project ID matches

**Need help?** Check the logs at `logs/pathgen-bot.log` for detailed error information.
