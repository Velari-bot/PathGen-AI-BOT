# PathGen Discord Bot Backend

A Node.js backend API that handles tournament commands, player stats, team predictions, fantasy scoring, and drafts for the PathGen Discord bot. Returns structured JSON responses for Discord embed integration.

## Features

- **Player Stats**: Track wins, losses, kills, deaths, KD ratio, and fantasy points
- **Team Predictions**: Calculate win chances and analyze team compositions
- **Fantasy Scoring**: Leaderboards for players and teams with fantasy points
- **Draft Management**: Handle fantasy draft sessions with real-time updates
- **Auto-Player Creation**: Automatically creates new players when they don't exist
- **JSON-Only Responses**: Clean structured data perfect for Discord embeds

## Quick Start

### **Local Development Setup**

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp env.example .env
   # Edit .env with your Discord bot token and PathGen API key
   ```

3. **Start PathGen API (Port 3001)**
   ```bash
   # In your PathGen website directory
   npm run dev
   ```

4. **Start Discord Bot (Port 3000)**
   ```bash
   # In this directory
   npm start
   # or use the startup script
   ./start-local.sh
   ```

5. **Test the Setup**
   ```bash
   ./test-local-setup.sh
   ```

### **Production Setup**

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   # or for development with auto-restart
   npm run dev
   ```

3. **Test the API**
   ```bash
   curl -X POST http://localhost:3000/api/discord \
     -H "Content-Type: application/json" \
     -d '{"command": "stats", "playerId": "Ninja"}'
   ```

## API Endpoint

**POST** `/api/discord`

### Request Format
```json
{
  "command": "stats | predict | fantasy | draft",
  "playerId": "discordId or in-game name",
  "teamId": "optional, if command involves a team",
  "matchId": "optional, current round/match reference",
  "draftId": "optional, for fantasy draft sessions",
  "round": "optional, current tournament round"
}
```

### Response Format
```json
{
  "success": true,
  "type": "stats | predict | fantasy | draft",
  "player": {
    "id": "PlayerID",
    "name": "PlayerName",
    "team": "TeamName",
    "wins": 0,
    "losses": 0,
    "kills": 0,
    "deaths": 0,
    "kd": 0.0,
    "capturePoints": 0,
    "fantasyPoints": 0,
    "specialist": "Role",
    "discordId": "discord123"
  },
  "team": {
    "id": "TeamID",
    "name": "TeamName",
    "winChance": 0,
    "topPlayers": [],
    "fantasyPoints": 0,
    "composition": []
  },
  "match": {
    "id": "MatchID",
    "teamA": "TeamName",
    "teamB": "TeamName",
    "status": "ongoing | completed",
    "round": 0
  },
  "draft": {
    "id": "DraftID",
    "status": "ongoing | completed",
    "availablePlayers": [],
    "draftedPlayers": [],
    "currentTurn": "TeamName",
    "round": 0,
    "totalRounds": 0
  },
  "leaderboard": {
    "players": [],
    "teams": []
  },
  "message": "Human-readable summary for Discord embed"
}
```

## Commands

### 1. Player Stats (`stats`)
Get detailed statistics for a player.

**Example Request:**
```json
{
  "command": "stats",
  "playerId": "Ninja"
}
```

**Example Response:**
```json
{
  "success": true,
  "type": "stats",
  "player": {
    "name": "Ninja",
    "team": "Team Liquid",
    "wins": 15,
    "losses": 3,
    "kills": 89,
    "deaths": 34,
    "kd": 2.62,
    "fantasyPoints": 245
  },
  "message": "📊 Stats for Ninja (Team Liquid): 15W-3L, 89K/34D (2.62 KD), 245 fantasy points"
}
```

### 2. Team Predictions (`predict`)
Get win predictions and team analysis.

**Example Request:**
```json
{
  "command": "predict",
  "teamId": "Team Liquid"
}
```

### 3. Fantasy Leaderboards (`fantasy`)
View fantasy scoring leaderboards.

**Example Request:**
```json
{
  "command": "fantasy",
  "playerId": "Ninja"
}
```

### 4. Draft Status (`draft`)
Check current draft session status.

**Example Request:**
```json
{
  "command": "draft",
  "draftId": "draft-1"
}
```

## Sample Data

The backend comes with pre-loaded sample data including:

- **Players**: Ninja (Team Liquid), Shroud (Cloud9), Tfue (FaZe Clan)
- **Teams**: Team Liquid, Cloud9, FaZe Clan
- **Matches**: Ongoing and completed tournament matches
- **Drafts**: Sample fantasy draft session

## Error Handling

All responses include a `success` field. Failed requests return:

```json
{
  "success": false,
  "error": "Error description",
  "message": "User-friendly error message"
}
```

## Configuration

Copy `env.example` to `.env` and configure:

```bash
PORT=3000
```

## Health Check

**GET** `/health` - Returns server status

```json
{
  "success": true,
  "message": "PathGen Discord Bot Backend is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Development

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-restart
- Server runs on `http://localhost:3000`
- API endpoint: `http://localhost:3000/api/discord`

## Integration with Discord Bot

This backend is designed to work seamlessly with Discord bots. The structured JSON responses can be directly used to create rich embeds with player stats, team predictions, and tournament information.

The `message` field in each response provides a pre-formatted string perfect for Discord embed descriptions.
