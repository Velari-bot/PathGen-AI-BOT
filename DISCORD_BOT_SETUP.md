# Complete Discord Bot Setup Guide

Based on your Discord Developer Portal, here's the step-by-step setup for PathGen Ai bot:

## 📋 Current Bot Information
- **Application ID**: `1419510308916957234`
- **Bot Username**: `PathGen Ai`
- **Public Key**: `3db8c191ab526f4f213872cfdb62322a832459a8a1f7a53bddc650cb2c220dc`

## 🔧 Step 1: General Information Page

✅ **Already Completed:**
- App Name: "PathGen Ai" 
- Application ID: `1419510308916957234`

**What to do:**
1. Add a **Description** (400 characters max):
   ```
   🎮 PathGen Tournament Bot - Advanced Discord bot for competitive gaming tournaments. Features player stats tracking, team predictions, fantasy leagues, live drafts, and real-time leaderboards. Perfect for esports communities and gaming tournaments.
   ```

2. Add **Tags** (up to 5):
   - `gaming`
   - `tournament` 
   - `esports`
   - `statistics`
   - `fantasy`

3. **App Icon** (Optional): Upload a gaming/tournament themed icon

## 🤖 Step 2: Bot Page Configuration

### Bot Settings:
1. **Username**: Keep "PathGen Ai" ✅
2. **Icon**: Upload a bot avatar (gaming themed)
3. **Banner**: Upload 680x240 banner (tournament/gaming theme)

### Token Management:
1. **Copy your Bot Token** → Add to `.env` as `DISCORD_BOT_TOKEN`
2. ⚠️ **NEVER share this token publicly**
3. If you need to see it again, click "Reset Token"

### Authorization Flow:
✅ **Recommended Settings:**
- ✅ **Public Bot**: Checked (so others can add your bot)
- ❌ **Requires OAuth2 Code Grant**: Unchecked (for easier setup)

### Privileged Gateway Intents:
✅ **Enable These Intents:**
- ✅ **Presence Intent**: For user status updates
- ✅ **Server Members Intent**: For member events  
- ✅ **Message Content Intent**: **CRITICAL** - Bot needs this to read commands

## 🔐 Step 3: OAuth2 Page

### Scopes Selection:
✅ **Required Scopes:**
- ✅ `bot` - Basic bot functionality
- ✅ `applications.commands` - Slash commands

### Bot Permissions:
✅ **General Permissions:**
- ✅ View Channels
- ✅ Manage Roles (for tournament roles)
- ✅ Manage Channels (for tournament channels)

✅ **Text Permissions:**
- ✅ Send Messages
- ✅ Send Messages in Threads
- ✅ Create Public Threads
- ✅ Create Private Threads
- ✅ Embed Links
- ✅ Attach Files
- ✅ Read Message History
- ✅ Mention Everyone
- ✅ Use External Emojis
- ✅ Use External Stickers
- ✅ Add Reactions
- ✅ Use Slash Commands
- ✅ Manage Messages (for draft management)

### Permissions Integer:
Your bot needs permissions integer: `274878057472`

### Bot Invite URL:
```
https://discord.com/api/oauth2/authorize?client_id=1419510308916957234&permissions=274878057472&scope=bot%20applications.commands
```

## 📺 Step 4: Webhooks Page

**Create webhooks in your Discord server:**

1. Go to each channel → Settings → Integrations → Webhooks
2. Create webhook for each channel:

### Required Webhooks:
- **Tournament Webhook** (`#tournament-announcements`)
- **Stats Webhook** (`#player-stats`) 
- **Fantasy Webhook** (`#fantasy-league`)
- **Draft Webhook** (`#draft-room`)
- **Leaderboard Webhook** (`#leaderboards`)

## 🎯 Step 5: Installation Page

### Install Link Settings:
1. **Install Link**: Use the OAuth2 URL above
2. **Default Install Settings**:
   - Guild Install: ✅ Enabled
   - User Install: ❌ Disabled (server-only bot)

## ⚙️ Step 6: App Verification (Future)

**When your bot reaches 100+ servers:**
- Submit for verification
- Provide bot description and usage
- Wait for Discord approval for privileged intents

## 🔧 Complete Environment Setup

Update your `.env` file with these values:

```env
# Discord Bot Configuration  
DISCORD_BOT_TOKEN=your_bot_token_from_bot_page
DISCORD_CLIENT_ID=1419510308916957234
DISCORD_GUILD_ID=your_server_id_here

# Get these from your Discord server
TOURNAMENT_CHANNEL_ID=your_tournament_channel_id
STATS_CHANNEL_ID=your_stats_channel_id  
FANTASY_CHANNEL_ID=your_fantasy_channel_id
DRAFT_CHANNEL_ID=your_draft_channel_id
LEADERBOARD_CHANNEL_ID=your_leaderboard_channel_id
ADMIN_CHANNEL_ID=your_admin_channel_id

# Create webhooks in each channel
TOURNAMENT_WEBHOOK_URL=https://discord.com/api/webhooks/your_webhook_url
STATS_WEBHOOK_URL=https://discord.com/api/webhooks/your_webhook_url
FANTASY_WEBHOOK_URL=https://discord.com/api/webhooks/your_webhook_url
DRAFT_WEBHOOK_URL=https://discord.com/api/webhooks/your_webhook_url
LEADERBOARD_WEBHOOK_URL=https://discord.com/api/webhooks/your_webhook_url
```

## 🚀 Testing Your Bot

1. **Invite bot to your server** using the OAuth2 URL
2. **Test basic functionality**:
   ```bash
   curl -X POST http://localhost:3000/api/discord \
     -H "Content-Type: application/json" \
     -d '{"command": "stats", "playerId": "TestPlayer"}'
   ```
3. **Verify bot permissions** in Discord server
4. **Test webhooks** are working

## ✅ Checklist

- [ ] Bot token copied to `.env`
- [ ] Privileged intents enabled (especially Message Content Intent)
- [ ] Bot invited to server with correct permissions
- [ ] All channels created and IDs copied
- [ ] All webhooks created and URLs copied
- [ ] Environment file completed
- [ ] Backend server running (`npm start`)
- [ ] Bot responding to test commands

## 🆘 Common Issues

**Bot not responding:**
- Check Message Content Intent is enabled
- Verify bot has Send Messages permission
- Check bot token is correct in `.env`

**Permission errors:**
- Re-invite bot with updated permissions
- Check role hierarchy in Discord server
- Verify bot role is above managed roles

**Webhook failures:**
- Regenerate webhook URLs if they're not working
- Check channel permissions for webhooks
- Test webhook URLs with curl

Your PathGen Ai bot is now ready for tournament management! 🎮
