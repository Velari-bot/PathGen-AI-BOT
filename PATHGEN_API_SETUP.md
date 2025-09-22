# 🎯 PathGen API Integration Setup

## 🚀 **Exclusive PathGen API Integration**

Your Discord bot now uses **ONLY** the PathGen API as its data source. All other gaming APIs have been removed to ensure data consistency and reliability.

## 🔧 **Required Configuration**

### **1. Environment Variables**
Add these to your `.env` file:

```env
# PathGen API Configuration (PRIMARY DATA SOURCE)
PATHGEN_API_URL=your_pathgen_api_url_here
PATHGEN_API_KEY=your_pathgen_api_key_here
```

**Please provide:**
- **PathGen API URL**: The base URL for your PathGen API
- **PathGen API Key**: Your authentication key for the API

## 📡 **API Endpoints Used**

The bot integrates with these PathGen API endpoints:

### **Player Data**
- `GET /players/{playerId}/stats` - Get player statistics
- `GET /players/search` - Search for players
- `POST /players` - Create new player
- `PATCH /players/{playerId}/stats` - Update player stats

### **Team Data**
- `GET /teams/{teamId}` - Get team information
- `GET /analytics/teams/predictions` - Get team win predictions

### **Tournament Data**
- `GET /tournaments` - Get tournaments
- `GET /tournaments/{tournamentId}` - Get specific tournament
- `GET /matches/{matchId}` - Get match data
- `GET /matches?status=active` - Get active matches

### **Fantasy & Drafts**
- `GET /fantasy/{leagueId}` - Get fantasy league data
- `GET /fantasy/{leagueId}/players/{playerId}` - Get fantasy player
- `GET /drafts/{draftId}` - Get draft information
- `GET /drafts?status=active` - Get active drafts

### **Leaderboards**
- `GET /leaderboard?type=players` - Get player leaderboard
- `GET /leaderboard?type=teams` - Get team leaderboard

### **Analytics**
- `GET /analytics/players/{playerId}/predictions` - Player predictions
- `GET /analytics/teams/predictions` - Team predictions

## 🎮 **Enhanced Features with PathGen API**

### **🔥 Real-Time Data**
- **Live player stats** directly from PathGen
- **Tournament updates** in real-time
- **Match results** as they happen

### **🤖 AI Predictions**
- **Smart win predictions** from PathGen's analytics
- **Team composition analysis** 
- **Player performance forecasting**

### **📊 Advanced Analytics**
- **Fantasy scoring** with PathGen algorithms
- **Player rankings** based on PathGen metrics
- **Team performance** analysis

## 🚀 **Bot Commands Enhanced**

### **`/stats [player]`**
```json
{
  "command": "stats",
  "playerId": "PlayerName"
}
```
**Now returns:**
- Real PathGen player stats
- Advanced metrics from PathGen
- Fantasy points calculated by PathGen
- Player rank and specialist role

### **`/predict [team]`**
```json
{
  "command": "predict", 
  "teamId": "TeamName"
}
```
**Now returns:**
- PathGen AI win predictions
- Team composition analysis
- Advanced team metrics
- Match predictions

### **`/fantasy [player]`**
```json
{
  "command": "fantasy",
  "playerId": "PlayerName"
}
```
**Now returns:**
- PathGen fantasy league data
- Real-time leaderboards
- Advanced fantasy scoring
- League standings

### **`/draft [draftId]`**
```json
{
  "command": "draft",
  "draftId": "draft123"
}
```
**Now returns:**
- Live draft data from PathGen
- Available players with PathGen stats
- Draft recommendations
- Real-time draft updates

## 🔍 **API Health Monitoring**

### **Health Check Endpoint**
```bash
GET /health
```

**Response includes:**
```json
{
  "success": true,
  "message": "PathGen Discord Bot Backend is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "pathgenApi": {
    "status": "connected",
    "apiUrl": "your-pathgen-api-url",
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

## 🛡️ **Fallback System**

The bot includes a robust fallback system:

1. **Primary**: PathGen API
2. **Secondary**: Firebase cached data
3. **Tertiary**: Local database with sample data

This ensures the bot **always responds** even if the PathGen API is temporarily unavailable.

## 🔧 **Setup Steps**

### **1. Configure Environment**
```bash
# Copy the template
cp env.example .env

# Edit .env and add:
PATHGEN_API_URL=https://your-pathgen-api.com/api/v1
PATHGEN_API_KEY=your-secret-api-key
```

### **2. Test API Connection**
```bash
# Start the bot
npm start

# Test the health endpoint
curl http://localhost:3000/health
```

### **3. Test Bot Commands**
```bash
# Test player stats
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{"command": "stats", "playerId": "TestPlayer"}'
```

## 🎯 **Expected PathGen API Response Format**

### **Player Stats Response**
```json
{
  "player": {
    "id": "player123",
    "username": "PlayerName",
    "displayName": "Player Display Name",
    "level": 50,
    "wins": 25,
    "losses": 10,
    "kills": 150,
    "deaths": 75,
    "kd": 2.0,
    "matches": 35,
    "winRate": 71.4,
    "score": 2500,
    "rank": "Diamond",
    "platform": "pc",
    "lastUpdated": "2024-01-01T00:00:00.000Z"
  }
}
```

### **Team Data Response**
```json
{
  "team": {
    "id": "team123",
    "name": "Team Name",
    "members": ["player1", "player2", "player3"],
    "wins": 15,
    "losses": 3,
    "winChance": 85,
    "fantasyPoints": 1250,
    "rank": "Champion",
    "composition": ["Assault", "Support", "Sniper"],
    "topPlayers": ["BestPlayer", "SecondBest"]
  }
}
```

## 📞 **Need PathGen API Details?**

Please provide:
1. **PathGen API Base URL**
2. **PathGen API Authentication Key**
3. **Any specific endpoint formats** if different from above

Once configured, your Discord bot will have **direct access** to all PathGen data with **real-time updates** and **AI-powered predictions**! 🚀
