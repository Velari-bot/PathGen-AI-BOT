# Discord Setup Guide for PathGen Bot

## 🔧 Environment Variables Setup

Copy `env.example` to `.env` and fill in the following values:

## 🤖 Discord Bot Configuration

### 1. Create Discord Application & Bot
1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" → Name it "PathGen Bot"
3. Go to "Bot" section → Click "Add Bot"
4. Copy the **Bot Token** → Set as `DISCORD_BOT_TOKEN`
5. Copy the **Application ID** → Set as `DISCORD_CLIENT_ID`

### 2. Get Server Guild ID
1. Enable Developer Mode in Discord (User Settings → Advanced → Developer Mode)
2. Right-click your Discord server → "Copy Server ID"
3. Set as `DISCORD_GUILD_ID`

## 📺 Required Discord Channels

Create these channels in your Discord server and get their IDs:

### **Channel Structure:**
```
📋 PathGen Tournament
├── 🏆 tournament-announcements    # TOURNAMENT_CHANNEL_ID
├── 📊 player-stats               # STATS_CHANNEL_ID  
├── 🎯 fantasy-league             # FANTASY_CHANNEL_ID
├── 📝 draft-room                 # DRAFT_CHANNEL_ID
├── 🏅 leaderboards              # LEADERBOARD_CHANNEL_ID
└── ⚙️ admin-commands             # ADMIN_CHANNEL_ID
```

### **How to Get Channel IDs:**
1. Right-click any channel → "Copy Channel ID"
2. Add each ID to your `.env` file

## 🔗 Discord Webhooks Setup

Create webhooks for automated messages in each channel:

### **Creating Webhooks:**
1. Go to Channel Settings → Integrations → Webhooks
2. Click "Create Webhook"
3. Copy the **Webhook URL**
4. Add to `.env` file

### **Required Webhooks:**
- **Tournament Webhook** (`TOURNAMENT_WEBHOOK_URL`)
  - For match announcements, bracket updates
- **Stats Webhook** (`STATS_WEBHOOK_URL`)
  - For automated stat updates, player achievements
- **Fantasy Webhook** (`FANTASY_WEBHOOK_URL`)
  - For fantasy league updates, scoring notifications
- **Draft Webhook** (`DRAFT_WEBHOOK_URL`)
  - For draft picks, turn notifications
- **Leaderboard Webhook** (`LEADERBOARD_WEBHOOK_URL`)
  - For daily/weekly leaderboard updates

## 👥 Discord Roles Setup

Create these roles and get their IDs:

### **Required Roles:**
1. **🔴 PathGen Admin** (`ADMIN_ROLE_ID`)
   - Full bot permissions, tournament management
2. **🟡 Tournament Organizer** (`TOURNAMENT_ORGANIZER_ROLE_ID`)
   - Can create matches, manage brackets
3. **🟢 Player** (`PLAYER_ROLE_ID`)
   - Can use stats commands, join drafts
4. **🔵 Team Captain** (`TEAM_CAPTAIN_ROLE_ID`)
   - Can manage team rosters, draft picks

### **How to Get Role IDs:**
1. Right-click any role → "Copy Role ID"
2. Add each ID to your `.env` file

## 🚀 Bot Permissions

When inviting your bot, it needs these permissions:

### **Required Bot Permissions:**
- ✅ Send Messages
- ✅ Embed Links
- ✅ Attach Files
- ✅ Read Message History
- ✅ Use Slash Commands
- ✅ Manage Messages (for draft management)
- ✅ Add Reactions
- ✅ Use External Emojis

### **Bot Invite URL:**
```
https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID&permissions=274878057472&scope=bot%20applications.commands
```
Replace `YOUR_CLIENT_ID` with your actual client ID.

## 📋 Channel Usage Examples

### **🏆 Tournament Channel**
```
🎮 MATCH ALERT 🎮
Team Liquid vs Cloud9
📅 Today at 8:00 PM EST
🎯 Round 2 - Winner's Bracket
```

### **📊 Stats Channel**
```
📈 PLAYER UPDATE 📈
Ninja just achieved:
• 25 Kill Streak
• 500 Total Kills
• New KD Record: 2.85
```

### **🎯 Fantasy Channel**
```
🏆 FANTASY LEADERBOARD 🏆
1. PlayerOne - 1,245 pts
2. GamerTwo - 1,198 pts
3. ProThree - 1,156 pts
```

### **📝 Draft Room**
```
🎯 DRAFT PICK 🎯
Round 3, Pick 2
Team Liquid's turn
⏰ 60 seconds remaining
Available: Ninja, Shroud, Tfue
```

## 🔐 Security Notes

- **Never commit your `.env` file** to version control
- **Regenerate bot token** if compromised
- **Limit webhook URLs** to trusted sources only
- **Use role permissions** to restrict bot commands

## 🧪 Testing Setup

1. Create a test Discord server
2. Set up channels and roles
3. Invite bot with permissions
4. Test commands in each channel
5. Verify webhooks are working

## 📱 Bot Commands Structure

The bot will respond to these slash commands:
- `/stats [player]` - Get player statistics
- `/predict [team]` - Get team win predictions
- `/fantasy [player]` - View fantasy leaderboards
- `/draft [action]` - Manage fantasy drafts
- `/leaderboard` - Show top players/teams

## 🎯 Ready to Launch!

Once you've filled in all the environment variables:

1. Copy `env.example` to `.env`
2. Fill in all the Discord IDs and URLs
3. Run `npm start` to launch the backend
4. Deploy your Discord bot to connect to this API
5. Test all commands in your Discord server

Your PathGen Discord bot is now ready to handle tournament management, player stats, fantasy leagues, and draft sessions!
