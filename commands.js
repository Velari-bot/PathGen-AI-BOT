// Command handlers for PathGen Discord Bot
const db = require('./database');
const firebaseService = require('./services/firebaseService');
const pathgenApiService = require('./services/pathgenApiService');
const discordService = require('./services/discordService');
const tournamentService = require('./services/tournamentService');

class CommandHandler {
  constructor() {
    this.commands = {
      stats: this.handleStats.bind(this),
      predict: this.handlePredict.bind(this),
      fantasy: this.handleFantasy.bind(this),
      draft: this.handleDraft.bind(this),
      tournaments: this.handleTournaments.bind(this),
      signup: this.handleSignup.bind(this),
      mytournaments: this.handleMyTournaments.bind(this)
    };
  }

  async execute(command, params) {
    const handler = this.commands[command];
    if (!handler) {
      return {
        success: false,
        error: `Unknown command: ${command}`,
        message: "Available commands: stats, predict, fantasy, draft"
      };
    }

    try {
      return await handler(params);
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: "An error occurred while processing your request"
      };
    }
  }

  async handleStats(params) {
    const { playerId, game = 'fortnite' } = params;
    
    if (!playerId) {
      return {
        success: false,
        error: "Player ID is required",
        message: "Please provide a player name or Discord ID"
      };
    }

    try {
      // Try to get player from Firebase first
      let player = await firebaseService.getPlayer(playerId) || 
                   await firebaseService.getPlayerByDiscordId(playerId);
      
      // If not in Firebase, check local database
      if (!player) {
        player = db.getPlayer(playerId);
      }

      // If still not found, try to fetch from PathGen API
      if (!player) {
        console.log(`Fetching stats for new player from PathGen API: ${playerId}`);
        
        // Try to get real stats from PathGen API
        const gameStats = await pathgenApiService.getPlayerStats(playerId, game);
        
        if (gameStats) {
          // Create player with real stats from PathGen API
          const fantasyPoints = pathgenApiService.calculateFantasyPoints(gameStats);
          
          player = {
            id: playerId.toLowerCase(),
            name: gameStats.name || gameStats.username || playerId,
            team: gameStats.team || "Free Agent",
            wins: gameStats.wins || 0,
            losses: gameStats.losses || 0,
            kills: gameStats.kills || 0,
            deaths: gameStats.deaths || 0,
            kd: parseFloat(gameStats.kd || 0),
            capturePoints: gameStats.score || 0,
            fantasyPoints: fantasyPoints.total,
            specialist: this.determineSpecialist(gameStats),
            discordId: params.discordId || `${playerId.toLowerCase()}123`,
            level: gameStats.level || 1,
            platform: gameStats.platform || 'pc',
            rank: gameStats.rank || 'Unranked',
            lastUpdated: gameStats.lastUpdated || new Date().toISOString()
          };

          // Save to both Firebase and local database
          await firebaseService.savePlayer(player.id, player);
          db.players.set(player.id, player);
        } else {
          // Create with default stats if PathGen API doesn't have the player
          player = db.createPlayer(playerId, params.discordId);
        }
      }

      // Calculate current fantasy points
      const fantasyCalculation = pathgenApiService.calculateFantasyPoints(player);

      return {
        success: true,
        type: "stats",
        player: {
          id: player.id,
          name: player.name,
          team: player.team,
          wins: player.wins,
          losses: player.losses,
          kills: player.kills,
          deaths: player.deaths,
          kd: parseFloat(player.kd?.toFixed(2) || 0),
          capturePoints: player.capturePoints,
          fantasyPoints: player.fantasyPoints,
          specialist: player.specialist,
          discordId: player.discordId,
          level: player.level,
          platform: player.platform
        },
        fantasyBreakdown: fantasyCalculation.breakdown,
        message: `📊 Stats for ${player.name} (${player.team}): ${player.wins}W-${player.losses}L, ${player.kills}K/${player.deaths}D (${(player.kd || 0).toFixed(2)} KD), ${player.fantasyPoints} fantasy points`
      };
    } catch (error) {
      console.error('Error in handleStats:', error);
      return {
        success: false,
        error: error.message,
        message: "Failed to retrieve player statistics"
      };
    }
  }

  determineSpecialist(gameStats) {
    const kd = parseFloat(gameStats.kd || 0);
    const winRate = parseFloat(gameStats.winRate || 0);
    
    if (kd > 3) return "Eliminator";
    if (winRate > 60) return "Strategist";
    if (kd > 2) return "Assault";
    if (winRate > 40) return "Support";
    return "Rookie";
  }

  async handlePredict(params) {
    const { teamId, matchId } = params;
    
    let team, match;
    
    try {
      // Try to get team from PathGen API first
      if (teamId) {
        team = await pathgenApiService.getTeamData(teamId);
        
        // If not found in PathGen API, check local database
        if (!team) {
          team = db.getTeam(teamId);
        }
        
        if (!team) {
          return {
            success: false,
            error: "Team not found",
            message: "The specified team could not be found in PathGen database"
          };
        }

        // Get AI predictions from PathGen API
        const predictions = await pathgenApiService.getTeamPredictions(teamId);
        if (predictions) {
          team.winChance = predictions.winChance || team.winChance;
          team.predictions = predictions;
        }
      }

      // Try to get match from PathGen API
      if (matchId) {
        match = await pathgenApiService.getMatch(matchId);
        
        // If not found in PathGen API, check local database
        if (!match) {
          match = db.getMatch(matchId);
        }
        
        if (!match) {
          // Get current active matches from PathGen API
          const activeMatches = await pathgenApiService.getActiveMatches();
          if (activeMatches.length > 0) {
            match = activeMatches[0];
          } else {
            // Fallback to local database
            const currentMatches = db.getCurrentMatches();
            if (currentMatches.length > 0) {
              match = currentMatches[0];
            }
          }
        }
      }
    } catch (error) {
      console.error('Error in handlePredict:', error);
      // Fallback to local database on API error
      if (teamId) team = db.getTeam(teamId);
      if (matchId) match = db.getMatch(matchId);
    }

    // If no specific team provided, try to get teams from match
    if (!team && match) {
      const teamA = db.getTeam(match.teamA.toLowerCase().replace(/\s+/g, '-'));
      const teamB = db.getTeam(match.teamB.toLowerCase().replace(/\s+/g, '-'));
      
      // Return prediction for both teams
      return {
        success: true,
        type: "predict",
        team: teamA || {
          name: match.teamA,
          winChance: 50,
          topPlayers: [],
          fantasyPoints: 0,
          composition: []
        },
        match: {
          id: match.id,
          teamA: match.teamA,
          teamB: match.teamB,
          status: match.status,
          round: match.round
        },
        message: `🔮 Match Prediction: ${match.teamA} vs ${match.teamB} - ${teamA ? teamA.winChance : 50}% win chance for ${match.teamA}`
      };
    }

    if (!team) {
      return {
        success: false,
        error: "No team or match specified",
        message: "Please provide a team ID or match ID for predictions"
      };
    }

    return {
      success: true,
      type: "predict",
      team: {
        id: team.id,
        name: team.name,
        winChance: team.winChance,
        topPlayers: team.topPlayers,
        fantasyPoints: team.fantasyPoints,
        composition: team.composition
      },
      match: match ? {
        id: match.id,
        teamA: match.teamA,
        teamB: match.teamB,
        status: match.status,
        round: match.round
      } : null,
      message: `🔮 ${team.name} has a ${team.winChance}% win chance with top players: ${team.topPlayers.join(', ')}`
    };
  }

  async handleFantasy(params) {
    const { playerId, leagueId = 'default' } = params;
    
    try {
      // Get leaderboards from PathGen API first
      let playerLeaderboard = await pathgenApiService.getLeaderboard('players', 'fortnite', 10);
      let teamLeaderboard = await pathgenApiService.getLeaderboard('teams', 'fortnite', 10);
      
      // Fallback to local database if PathGen API fails
      if (!playerLeaderboard.length) {
        playerLeaderboard = db.getPlayerLeaderboard();
      }
      if (!teamLeaderboard.length) {
        teamLeaderboard = db.getTeamLeaderboard();
      }
      
      let player = null;
      if (playerId) {
        // Try to get fantasy player data from PathGen API
        player = await pathgenApiService.getFantasyPlayer(playerId, leagueId);
        
        // If not found in fantasy league, get regular player stats
        if (!player) {
          player = await pathgenApiService.getPlayerStats(playerId);
        }
        
        // Fallback to local database
        if (!player) {
          player = await firebaseService.getPlayer(playerId) || 
                   await firebaseService.getPlayerByDiscordId(playerId) ||
                   db.getPlayer(playerId);
        }
        
        // Create player if not found anywhere
        if (!player) {
          player = db.createPlayer(playerId, params.discordId);
        }
      }
    } catch (error) {
      console.error('Error in handleFantasy:', error);
      // Fallback to local database on API error
      const playerLeaderboard = db.getPlayerLeaderboard();
      const teamLeaderboard = db.getTeamLeaderboard();
      
      let player = null;
      if (playerId) {
        player = db.getPlayer(playerId);
        if (!player) {
          player = db.createPlayer(playerId, params.discordId);
        }
      }
    }

    return {
      success: true,
      type: "fantasy",
      player: player ? {
        id: player.id,
        name: player.name,
        team: player.team,
        wins: player.wins,
        losses: player.losses,
        kills: player.kills,
        deaths: player.deaths,
        kd: parseFloat(player.kd.toFixed(2)),
        capturePoints: player.capturePoints,
        fantasyPoints: player.fantasyPoints,
        specialist: player.specialist,
        discordId: player.discordId
      } : null,
      leaderboard: {
        players: playerLeaderboard.map(p => ({
          name: p.name,
          team: p.team,
          fantasyPoints: p.fantasyPoints,
          kd: parseFloat(p.kd.toFixed(2)),
          specialist: p.specialist
        })),
        teams: teamLeaderboard.map(t => ({
          name: t.name,
          fantasyPoints: t.fantasyPoints,
          winChance: t.winChance,
          topPlayers: t.topPlayers
        }))
      },
      message: player 
        ? `🏆 Fantasy: ${player.name} has ${player.fantasyPoints} points (Rank #${playerLeaderboard.findIndex(p => p.id === player.id) + 1})`
        : `🏆 Fantasy Leaderboard - Top player: ${playerLeaderboard[0]?.name || 'None'} (${playerLeaderboard[0]?.fantasyPoints || 0} pts)`
    };
  }

  async handleDraft(params) {
    const { draftId } = params;
    
    let draft = null;
    
    try {
      // Try to get draft from PathGen API first
      if (draftId) {
        draft = await pathgenApiService.getDraft(draftId);
      } else {
        // Get active drafts from PathGen API
        const activeDrafts = await pathgenApiService.getActiveDrafts();
        if (activeDrafts.length > 0) {
          draft = activeDrafts[0];
        }
      }
      
      // Fallback to local database if PathGen API fails
      if (!draft) {
        draft = draftId ? db.getDraft(draftId) : db.getActiveDraft();
      }
    } catch (error) {
      console.error('Error in handleDraft:', error);
      // Fallback to local database on API error
      draft = draftId ? db.getDraft(draftId) : db.getActiveDraft();
    }
    
    if (!draft) {
      return {
        success: false,
        error: "No active draft found",
        message: "There are currently no active draft sessions in PathGen database"
      };
    }

    return {
      success: true,
      type: "draft",
      draft: {
        id: draft.id,
        status: draft.status,
        availablePlayers: draft.availablePlayers,
        draftedPlayers: draft.draftedPlayers,
        currentTurn: draft.currentTurn,
        round: draft.round,
        totalRounds: draft.totalRounds
      },
      message: `🎯 Draft ${draft.id}: Round ${draft.round}/${draft.totalRounds} - ${draft.currentTurn}'s turn. ${draft.availablePlayers.length} players available`
    };
  }

  async handleTournaments(params) {
    try {
      const tournaments = await tournamentService.getAvailableTournaments();
      
      if (!tournaments || tournaments.length === 0) {
        return {
          success: false,
          error: "No tournaments available",
          message: "There are currently no upcoming tournaments available for registration"
        };
      }

      return {
        success: true,
        type: "tournaments",
        tournaments: tournaments.map(t => ({
          id: t.id,
          date: t.dateString,
          time: t.timeString,
          fullDateTime: t.fullDateTime,
          weekNumber: t.weekNumber,
          registrationOpen: t.registrationOpen,
          currentPlayers: t.currentPlayers,
          maxPlayers: t.maxPlayers,
          entryFee: t.entryFee,
          prizePool: t.prizePool,
          game: t.game || 'fortnite',
          format: t.format || 'solo'
        })),
        message: `🏆 **Available Tournaments** (Every Saturday at 6 PM EST)\n\n${tournaments.slice(0, 5).map(t => 
          `**${t.weekNumber}.** ${t.dateString} at ${t.timeString}\n` +
          `👥 ${t.currentPlayers}/${t.maxPlayers} players • ${t.entryFee > 0 ? `$${t.entryFee} entry` : 'Free'}\n` +
          `📝 Registration: ${t.registrationOpen ? '✅ Open' : '❌ Closed'}\n`
        ).join('\n')}\n\nUse \`/signup [tournamentId]\` to register!`
      };
    } catch (error) {
      console.error('Error in handleTournaments:', error);
      return {
        success: false,
        error: error.message,
        message: "Failed to retrieve tournament information"
      };
    }
  }

  async handleSignup(params) {
    const { playerId, tournamentId, epicUsername, platform = 'pc' } = params;
    
    if (!playerId) {
      return {
        success: false,
        error: "Player ID is required",
        message: "Please provide your player name or Discord ID"
      };
    }

    if (!tournamentId) {
      return {
        success: false,
        error: "Tournament ID is required",
        message: "Please specify which tournament you want to sign up for. Use `/tournaments` to see available tournaments."
      };
    }

    try {
      // Get player data
      let player = await firebaseService.getPlayer(playerId) || 
                   await firebaseService.getPlayerByDiscordId(playerId) ||
                   db.getPlayer(playerId);

      if (!player) {
        // Create basic player profile
        player = {
          id: playerId.toLowerCase(),
          name: playerId,
          discordId: params.discordId || `${playerId.toLowerCase()}123`,
          epicUsername: epicUsername || playerId,
          platform: platform
        };
      }

      // Sign up for tournament
      const signupResult = await tournamentService.signupPlayer(playerId, tournamentId, {
        name: player.name,
        discordId: player.discordId,
        epicUsername: epicUsername || player.epicUsername || playerId,
        platform: platform
      });

      if (signupResult.success) {
        return {
          success: true,
          type: "signup",
          tournament: signupResult.tournament,
          signup: signupResult.signup,
          message: signupResult.message
        };
      } else {
        return {
          success: false,
          error: signupResult.error,
          message: signupResult.message
        };
      }
    } catch (error) {
      console.error('Error in handleSignup:', error);
      return {
        success: false,
        error: error.message,
        message: "Failed to register for tournament"
      };
    }
  }

  async handleMyTournaments(params) {
    const { playerId } = params;
    
    if (!playerId) {
      return {
        success: false,
        error: "Player ID is required",
        message: "Please provide your player name or Discord ID"
      };
    }

    try {
      const registrations = await tournamentService.getPlayerRegistrations(playerId);
      
      if (!registrations || registrations.length === 0) {
        return {
          success: true,
          type: "mytournaments",
          registrations: [],
          message: `📅 You are not currently registered for any tournaments.\n\nUse \`/tournaments\` to see available tournaments and \`/signup [tournamentId]\` to register!`
        };
      }

      return {
        success: true,
        type: "mytournaments",
        registrations: registrations.map(reg => ({
          tournamentId: reg.tournamentId,
          date: reg.tournament?.dateString || reg.date || 'Unknown',
          status: reg.status,
          signupTime: reg.signupTime,
          epicUsername: reg.epicUsername,
          platform: reg.platform
        })),
        message: `📅 **Your Tournament Registrations**\n\n${registrations.map(reg => 
          `**${reg.tournamentId}** - ${reg.tournament?.dateString || reg.date || 'Unknown'}\n` +
          `Status: ${reg.status} • Platform: ${reg.platform.toUpperCase()}\n` +
          `Epic Username: ${reg.epicUsername}\n`
        ).join('\n')}`
      };
    } catch (error) {
      console.error('Error in handleMyTournaments:', error);
      return {
        success: false,
        error: error.message,
        message: "Failed to retrieve your tournament registrations"
      };
    }
  }
}

module.exports = new CommandHandler();
