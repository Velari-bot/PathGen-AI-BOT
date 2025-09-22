# 🏆 Tournament Signup System

## 📅 **Tournament Schedule**

**Every Saturday at 6:00 PM EST** starting **October 3rd, 2024**

### **Tournament Dates:**
- **Week 1**: Saturday, October 3rd, 2024 at 6:00 PM EST
- **Week 2**: Saturday, October 10th, 2024 at 6:00 PM EST  
- **Week 3**: Saturday, October 17th, 2024 at 6:00 PM EST
- **Week 4**: Saturday, October 24th, 2024 at 6:00 PM EST
- **Week 5**: Saturday, October 31st, 2024 at 6:00 PM EST
- **Week 6**: Saturday, November 7th, 2024 at 6:00 PM EST
- **Week 7**: Saturday, November 14th, 2024 at 6:00 PM EST
- **Week 8**: Saturday, November 21st, 2024 at 6:00 PM EST
- *...and continuing every Saturday*

## 🎮 **How to Sign Up**

### **Step 1: View Available Tournaments**
```bash
# See all upcoming tournaments
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{"command": "tournaments"}'
```

**Response:**
```json
{
  "success": true,
  "type": "tournaments",
  "tournaments": [
    {
      "id": "tournament_20241003",
      "date": "Saturday, October 3, 2024",
      "time": "6:00 PM EST",
      "fullDateTime": "Saturday, October 3, 2024 at 6:00 PM EST",
      "weekNumber": 1,
      "registrationOpen": true,
      "currentPlayers": 0,
      "maxPlayers": 100,
      "entryFee": 0,
      "game": "fortnite",
      "format": "solo"
    }
  ],
  "message": "🏆 Available Tournaments (Every Saturday at 6 PM EST)..."
}
```

### **Step 2: Register for a Tournament**
```bash
# Sign up for a specific tournament
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{
    "command": "signup",
    "playerId": "YourEpicUsername",
    "tournamentId": "tournament_20241003",
    "epicUsername": "YourEpicUsername",
    "platform": "pc"
  }'
```

**Response:**
```json
{
  "success": true,
  "type": "signup",
  "tournament": {
    "id": "tournament_20241003",
    "dateString": "Saturday, October 3, 2024",
    "timeString": "6:00 PM EST"
  },
  "signup": {
    "playerId": "YourEpicUsername",
    "tournamentId": "tournament_20241003",
    "epicUsername": "YourEpicUsername",
    "platform": "pc",
    "status": "registered"
  },
  "message": "✅ Successfully registered for Saturday, October 3, 2024 at 6:00 PM EST!"
}
```

### **Step 3: Check Your Registrations**
```bash
# View your tournament registrations
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{"command": "mytournaments", "playerId": "YourEpicUsername"}'
```

## 🎯 **Discord Bot Commands**

### **`/tournaments`**
Shows all available tournaments with:
- Date and time (EST)
- Registration status (Open/Closed)
- Current player count
- Entry fee information
- Tournament format

### **`/signup [tournamentId]`**
Registers you for a specific tournament:
- Requires your Epic username
- Platform selection (PC, Xbox, PlayStation, Mobile)
- Automatic Discord notifications
- Registration confirmation

### **`/mytournaments [playerId]`**
Shows your current tournament registrations:
- All tournaments you're signed up for
- Registration status
- Tournament dates and times
- Platform information

## ⏰ **Registration Rules**

### **Registration Opens:**
- **Immediately** when tournaments are created
- **No early registration limits**

### **Registration Closes:**
- **2 hours before tournament start**
- **Example**: Tournament at 6:00 PM EST → Registration closes at 4:00 PM EST

### **Tournament Capacity:**
- **Maximum 100 players** per tournament
- **First come, first served** basis
- **Automatic waitlist** when full

## 🎮 **Tournament Details**

### **Game**: Fortnite
### **Format**: Solo
### **Entry Fee**: Free
### **Prize Pool**: TBD (based on participants)
### **Platform**: Cross-platform (PC, Xbox, PlayStation, Mobile)

## 🔔 **Discord Notifications**

### **Registration Notifications:**
- **Automatic Discord webhook** when someone signs up
- **Real-time player count updates**
- **Registration status changes**

### **Tournament Reminders:**
- **24 hours before** tournament start
- **2 hours before** tournament start
- **Tournament starting** notifications

## 📊 **Tournament Management**

### **For Tournament Organizers:**

**View All Registrations:**
```bash
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{"command": "tournaments"}'
```

**Check Specific Tournament:**
```bash
curl -X POST http://localhost:3000/api/discord \
  -H "Content-Type: application/json" \
  -d '{"command": "tournaments", "tournamentId": "tournament_20241003"}'
```

## 🛡️ **Error Handling**

### **Common Errors:**

**Tournament Not Found:**
```json
{
  "success": false,
  "error": "Tournament not found",
  "message": "The selected tournament does not exist or is not available for signup"
}
```

**Registration Closed:**
```json
{
  "success": false,
  "error": "Registration closed",
  "message": "Registration for this tournament closed at 4:00 PM EST"
}
```

**Tournament Full:**
```json
{
  "success": false,
  "error": "Tournament full",
  "message": "This tournament has reached its maximum capacity"
}
```

## 🚀 **Integration with PathGen API**

### **Tournament Data Flow:**
1. **PathGen API** → Tournament creation and management
2. **Discord Bot** → Player registration and notifications
3. **Firebase** → Data persistence and caching
4. **Discord Webhooks** → Real-time notifications

### **API Endpoints Used:**
- `GET /tournaments` - Get available tournaments
- `POST /tournaments/{id}/signups` - Register player
- `GET /players/{id}/tournaments` - Get player registrations

## 📱 **Discord Integration**

### **Rich Embeds:**
- **Tournament cards** with all details
- **Registration confirmations** with player info
- **Leaderboards** and player counts
- **Time zone conversion** (EST display)

### **Interactive Elements:**
- **Reaction-based** tournament selection
- **Button components** for quick signup
- **Dropdown menus** for tournament selection

## 🎯 **Ready to Launch!**

Your tournament signup system is now ready with:

✅ **Weekly Saturday tournaments** at 6 PM EST  
✅ **Automatic date generation** starting October 3rd  
✅ **Discord integration** with rich embeds  
✅ **PathGen API integration** for data management  
✅ **Real-time notifications** and updates  
✅ **Cross-platform support** for all players  
✅ **Registration management** with capacity limits  

**Start your tournaments and let the players sign up!** 🏆
