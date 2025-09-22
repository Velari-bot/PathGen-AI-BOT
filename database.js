// In-memory database for PathGen Discord Bot
class Database {
  constructor() {
    this.players = new Map();
    this.teams = new Map();
    this.matches = new Map();
    this.drafts = new Map();
    this.initializeTestData();
  }

  // Initialize with some test data
  initializeTestData() {
    // Sample players
    const samplePlayers = [
      {
        id: "ninja",
        name: "Ninja",
        team: "Team Liquid",
        wins: 15,
        losses: 3,
        kills: 89,
        deaths: 34,
        kd: 2.62,
        capturePoints: 45,
        fantasyPoints: 245,
        specialist: "Assault",
        discordId: "ninja123"
      },
      {
        id: "shroud",
        name: "Shroud",
        team: "Cloud9",
        wins: 12,
        losses: 6,
        kills: 76,
        deaths: 42,
        kd: 1.81,
        capturePoints: 38,
        fantasyPoints: 198,
        specialist: "Sniper",
        discordId: "shroud456"
      },
      {
        id: "tfue",
        name: "Tfue",
        team: "FaZe Clan",
        wins: 18,
        losses: 2,
        kills: 95,
        deaths: 28,
        kd: 3.39,
        capturePoints: 52,
        fantasyPoints: 278,
        specialist: "Flanker",
        discordId: "tfue789"
      }
    ];

    samplePlayers.forEach(player => {
      this.players.set(player.id, player);
    });

    // Sample teams
    const sampleTeams = [
      {
        id: "team-liquid",
        name: "Team Liquid",
        winChance: 75,
        topPlayers: ["Ninja"],
        fantasyPoints: 245,
        composition: ["Assault", "Support", "Sniper"]
      },
      {
        id: "cloud9",
        name: "Cloud9",
        winChance: 60,
        topPlayers: ["Shroud"],
        fantasyPoints: 198,
        composition: ["Sniper", "Assault", "Medic"]
      },
      {
        id: "faze-clan",
        name: "FaZe Clan",
        winChance: 85,
        topPlayers: ["Tfue"],
        fantasyPoints: 278,
        composition: ["Flanker", "Assault", "Support"]
      }
    ];

    sampleTeams.forEach(team => {
      this.teams.set(team.id, team);
    });

    // Sample matches
    const sampleMatches = [
      {
        id: "match-1",
        teamA: "Team Liquid",
        teamB: "Cloud9",
        status: "ongoing",
        round: 1
      },
      {
        id: "match-2",
        teamA: "FaZe Clan",
        teamB: "Team Liquid",
        status: "completed",
        round: 2
      }
    ];

    sampleMatches.forEach(match => {
      this.matches.set(match.id, match);
    });

    // Sample draft
    const sampleDraft = {
      id: "draft-1",
      status: "ongoing",
      availablePlayers: ["Ninja", "Shroud", "Tfue"],
      draftedPlayers: [],
      currentTurn: "Team Liquid",
      round: 1,
      totalRounds: 3
    };

    this.drafts.set(sampleDraft.id, sampleDraft);
  }

  // Player operations
  getPlayer(playerId) {
    // Try to find by ID first
    let player = this.players.get(playerId.toLowerCase());
    
    // If not found, try to find by name
    if (!player) {
      for (const [key, p] of this.players) {
        if (p.name.toLowerCase() === playerId.toLowerCase()) {
          player = p;
          break;
        }
      }
    }

    // If not found, try to find by discordId
    if (!player) {
      for (const [key, p] of this.players) {
        if (p.discordId === playerId) {
          player = p;
          break;
        }
      }
    }

    return player;
  }

  createPlayer(playerId, discordId = null) {
    const newPlayer = {
      id: playerId.toLowerCase(),
      name: playerId,
      team: "Free Agent",
      wins: 0,
      losses: 0,
      kills: 0,
      deaths: 0,
      kd: 0.0,
      capturePoints: 0,
      fantasyPoints: 0,
      specialist: "Unassigned",
      discordId: discordId || `${playerId.toLowerCase()}123`
    };

    this.players.set(newPlayer.id, newPlayer);
    return newPlayer;
  }

  updatePlayer(playerId, updates) {
    const player = this.getPlayer(playerId);
    if (player) {
      Object.assign(player, updates);
      // Recalculate KD if kills or deaths changed
      if (updates.kills !== undefined || updates.deaths !== undefined) {
        player.kd = player.deaths > 0 ? player.kills / player.deaths : player.kills;
      }
    }
    return player;
  }

  // Team operations
  getTeam(teamId) {
    return this.teams.get(teamId.toLowerCase()) || 
           Array.from(this.teams.values()).find(t => t.name.toLowerCase() === teamId.toLowerCase());
  }

  getAllTeams() {
    return Array.from(this.teams.values());
  }

  // Match operations
  getMatch(matchId) {
    return this.matches.get(matchId);
  }

  getCurrentMatches() {
    return Array.from(this.matches.values()).filter(match => match.status === "ongoing");
  }

  // Draft operations
  getDraft(draftId) {
    return this.drafts.get(draftId);
  }

  getActiveDraft() {
    return Array.from(this.drafts.values()).find(draft => draft.status === "ongoing");
  }

  // Leaderboard operations
  getPlayerLeaderboard() {
    return Array.from(this.players.values())
      .sort((a, b) => b.fantasyPoints - a.fantasyPoints)
      .slice(0, 10);
  }

  getTeamLeaderboard() {
    return Array.from(this.teams.values())
      .sort((a, b) => b.fantasyPoints - a.fantasyPoints)
      .slice(0, 10);
  }
}

module.exports = new Database();
