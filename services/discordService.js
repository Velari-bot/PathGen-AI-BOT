// Discord Service for PathGen Bot
const axios = require('axios');

class DiscordService {
  constructor() {
    this.webhooks = {
      tournament: process.env.TOURNAMENT_WEBHOOK_URL,
      stats: process.env.STATS_WEBHOOK_URL,
      fantasy: process.env.FANTASY_WEBHOOK_URL,
      draft: process.env.DRAFT_WEBHOOK_URL,
      leaderboard: process.env.LEADERBOARD_WEBHOOK_URL
    };
  }

  // Send webhook message
  async sendWebhook(webhookType, embed, content = null) {
    try {
      const webhookUrl = this.webhooks[webhookType];
      if (!webhookUrl) {
        console.error(`No webhook URL configured for type: ${webhookType}`);
        return false;
      }

      const payload = {
        content: content,
        embeds: [embed],
        username: 'PathGen Bot',
        avatar_url: 'https://pathgen.online/bot-avatar.png'
      };

      const response = await axios.post(webhookUrl, payload);
      return response.status === 204;
    } catch (error) {
      console.error(`Error sending ${webhookType} webhook:`, error.message);
      return false;
    }
  }

  // Tournament Announcements
  async announceTournament(tournamentData) {
    const embed = {
      title: '🏆 Tournament Announcement',
      description: `**${tournamentData.name}** is starting soon!`,
      color: 0xFF6B35,
      fields: [
        {
          name: '📅 Start Time',
          value: tournamentData.startTime || 'TBD',
          inline: true
        },
        {
          name: '🎮 Game',
          value: tournamentData.game || 'Fortnite',
          inline: true
        },
        {
          name: '👥 Players',
          value: `${tournamentData.playerCount || 0} registered`,
          inline: true
        },
        {
          name: '🏅 Prize Pool',
          value: tournamentData.prizePool || 'Glory',
          inline: true
        }
      ],
      thumbnail: {
        url: 'https://pathgen.online/tournament-icon.png'
      },
      timestamp: new Date().toISOString(),
      footer: {
        text: 'PathGen Tournament System',
        icon_url: 'https://pathgen.online/logo.png'
      }
    };

    return await this.sendWebhook('tournament', embed, '🚨 **TOURNAMENT ALERT** 🚨');
  }

  // Match Results
  async announceMatchResult(matchData) {
    const embed = {
      title: '⚔️ Match Result',
      description: `**${matchData.winner}** defeats **${matchData.loser}**!`,
      color: 0x00D084,
      fields: [
        {
          name: '🏆 Winner',
          value: matchData.winner,
          inline: true
        },
        {
          name: '💔 Eliminated',
          value: matchData.loser,
          inline: true
        },
        {
          name: '📊 Score',
          value: matchData.score || 'N/A',
          inline: true
        },
        {
          name: '⏱️ Duration',
          value: matchData.duration || 'Unknown',
          inline: true
        }
      ],
      timestamp: new Date().toISOString()
    };

    return await this.sendWebhook('tournament', embed);
  }

  // Player Stats Updates
  async announcePlayerAchievement(playerData, achievement) {
    const embed = {
      title: '🌟 Player Achievement',
      description: `**${playerData.name}** has achieved something amazing!`,
      color: 0xFFD700,
      fields: [
        {
          name: '🎯 Achievement',
          value: achievement.title,
          inline: false
        },
        {
          name: '📈 Current Stats',
          value: `**KD:** ${playerData.kd}\n**Wins:** ${playerData.wins}\n**Fantasy Points:** ${playerData.fantasyPoints}`,
          inline: true
        },
        {
          name: '🏅 Rank',
          value: achievement.rank || 'Unranked',
          inline: true
        }
      ],
      thumbnail: {
        url: playerData.avatar || 'https://pathgen.online/default-avatar.png'
      },
      timestamp: new Date().toISOString()
    };

    return await this.sendWebhook('stats', embed);
  }

  // Fantasy League Updates
  async announceFantasyUpdate(leaderboardData) {
    const topPlayers = leaderboardData.players.slice(0, 5);
    
    const embed = {
      title: '🏆 Fantasy Leaderboard Update',
      description: 'Current top performers in the fantasy league!',
      color: 0x9B59B6,
      fields: topPlayers.map((player, index) => ({
        name: `${index + 1}. ${player.name}`,
        value: `**${player.fantasyPoints}** points\n${player.team} • ${player.kd} KD`,
        inline: true
      })),
      timestamp: new Date().toISOString()
    };

    return await this.sendWebhook('fantasy', embed);
  }

  // Draft Notifications
  async announceDraftPick(draftData, pick) {
    const embed = {
      title: '🎯 Draft Pick Alert',
      description: `**${pick.team}** has made their selection!`,
      color: 0x3498DB,
      fields: [
        {
          name: '🏃‍♂️ Player Selected',
          value: pick.playerName,
          inline: true
        },
        {
          name: '📊 Player Stats',
          value: `**KD:** ${pick.playerStats?.kd || 'N/A'}\n**Fantasy Points:** ${pick.playerStats?.fantasyPoints || 0}`,
          inline: true
        },
        {
          name: '🎲 Draft Status',
          value: `Round ${draftData.round}/${draftData.totalRounds}\n${draftData.availablePlayers.length} players remaining`,
          inline: true
        },
        {
          name: '⏭️ Next Pick',
          value: draftData.currentTurn,
          inline: true
        }
      ],
      timestamp: new Date().toISOString()
    };

    return await this.sendWebhook('draft', embed);
  }

  // Daily Leaderboard
  async sendDailyLeaderboard(leaderboardData) {
    const embed = {
      title: '📊 Daily Leaderboard',
      description: 'Top performers from the last 24 hours!',
      color: 0xE74C3C,
      fields: [
        {
          name: '🏆 Top Players',
          value: leaderboardData.players.slice(0, 3).map((player, index) => 
            `${index + 1}. **${player.name}** - ${player.fantasyPoints} pts`
          ).join('\n'),
          inline: true
        },
        {
          name: '👥 Top Teams',
          value: leaderboardData.teams.slice(0, 3).map((team, index) => 
            `${index + 1}. **${team.name}** - ${team.fantasyPoints} pts`
          ).join('\n'),
          inline: true
        },
        {
          name: '📈 Stats',
          value: `**Total Players:** ${leaderboardData.totalPlayers || 0}\n**Active Tournaments:** ${leaderboardData.activeTournaments || 0}`,
          inline: true
        }
      ],
      timestamp: new Date().toISOString(),
      footer: {
        text: 'Updated daily at midnight UTC'
      }
    };

    return await this.sendWebhook('leaderboard', embed, '📊 **DAILY LEADERBOARD UPDATE** 📊');
  }

  // Error Notifications (to admin channel)
  async notifyError(error, context) {
    const embed = {
      title: '⚠️ Bot Error Report',
      description: 'An error occurred in the PathGen bot system.',
      color: 0xE74C3C,
      fields: [
        {
          name: '🐛 Error Message',
          value: error.message || 'Unknown error',
          inline: false
        },
        {
          name: '📍 Context',
          value: context || 'No context provided',
          inline: false
        },
        {
          name: '⏰ Timestamp',
          value: new Date().toISOString(),
          inline: true
        }
      ]
    };

    // Send to admin webhook or tournament webhook as fallback
    return await this.sendWebhook('tournament', embed, '🚨 **ERROR ALERT** 🚨');
  }

  // Custom embed sender
  async sendCustomEmbed(webhookType, title, description, fields = [], color = 0x00AE86) {
    const embed = {
      title: title,
      description: description,
      color: color,
      fields: fields,
      timestamp: new Date().toISOString(),
      footer: {
        text: 'PathGen Bot',
        icon_url: 'https://pathgen.online/logo.png'
      }
    };

    return await this.sendWebhook(webhookType, embed);
  }

  // Test webhook connectivity
  async testWebhooks() {
    const results = {};
    
    for (const [type, url] of Object.entries(this.webhooks)) {
      if (url) {
        try {
          const testEmbed = {
            title: '🧪 Webhook Test',
            description: `Testing ${type} webhook connectivity`,
            color: 0x00AE86,
            timestamp: new Date().toISOString()
          };
          
          const success = await this.sendWebhook(type, testEmbed);
          results[type] = success ? '✅ Connected' : '❌ Failed';
        } catch (error) {
          results[type] = `❌ Error: ${error.message}`;
        }
      } else {
        results[type] = '⚠️ No URL configured';
      }
    }
    
    return results;
  }
}

module.exports = new DiscordService();
