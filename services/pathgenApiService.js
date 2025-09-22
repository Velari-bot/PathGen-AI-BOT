// PathGen API Service - Primary Data Source
const axios = require('axios');

class PathGenApiService {
  constructor() {
    this.apiUrl = process.env.PATHGEN_API_URL;
    this.apiKey = process.env.PATHGEN_API_KEY;
    this.headers = {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
      'User-Agent': 'PathGen-Discord-Bot/1.0'
    };
  }

  // Check if API is configured
  isConfigured() {
    return !!(this.apiUrl && this.apiKey);
  }

  // Check if running in local development
  isLocalDevelopment() {
    return this.apiUrl && this.apiUrl.includes('localhost');
  }

  // Generic API request handler
  async makeRequest(endpoint, method = 'GET', data = null) {
    if (!this.isConfigured()) {
      throw new Error('PathGen API not configured. Please set PATHGEN_API_URL and PATHGEN_API_KEY');
    }

    try {
      const config = {
        method,
        url: `${this.apiUrl}${endpoint}`,
        headers: this.headers,
        timeout: 10000
      };

      if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
        config.data = data;
      } else if (data && method === 'GET') {
        config.params = data;
      }

      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.error(`PathGen API Error [${endpoint}]:`, error.response?.data || error.message);
      throw new Error(`PathGen API request failed: ${error.response?.status || error.message}`);
    }
  }

  // Player Stats
  async getPlayerStats(playerId, game = 'fortnite') {
    try {
      const response = await this.makeRequest(`/players/${playerId}/stats`, 'GET', { game });
      
      if (response && response.player) {
        return {
          id: response.player.id,
          username: response.player.username,
          name: response.player.displayName || response.player.username,
          level: response.player.level || 1,
          wins: response.player.wins || 0,
          losses: response.player.losses || 0,
          kills: response.player.kills || 0,
          deaths: response.player.deaths || 0,
          kd: response.player.kd || 0,
          matches: response.player.matches || 0,
          winRate: response.player.winRate || 0,
          score: response.player.score || 0,
          rank: response.player.rank || 'Unranked',
          platform: response.player.platform || 'pc',
          game: game,
          lastUpdated: response.player.lastUpdated || new Date().toISOString()
        };
      }
      return null;
    } catch (error) {
      console.error('Error fetching player stats from PathGen API:', error.message);
      return null;
    }
  }

  // Search Players
  async searchPlayer(query, game = 'fortnite') {
    try {
      const response = await this.makeRequest('/players/search', 'GET', { 
        q: query, 
        game: game,
        limit: 10 
      });
      
      return response.players || [];
    } catch (error) {
      console.error('Error searching players:', error.message);
      return [];
    }
  }

  // Team Data
  async getTeamData(teamId) {
    try {
      const response = await this.makeRequest(`/teams/${teamId}`);
      
      if (response && response.team) {
        return {
          id: response.team.id,
          name: response.team.name,
          members: response.team.members || [],
          wins: response.team.wins || 0,
          losses: response.team.losses || 0,
          winChance: response.team.winChance || 50,
          fantasyPoints: response.team.fantasyPoints || 0,
          rank: response.team.rank || 'Unranked',
          composition: response.team.composition || [],
          topPlayers: response.team.topPlayers || [],
          lastUpdated: response.team.lastUpdated || new Date().toISOString()
        };
      }
      return null;
    } catch (error) {
      console.error('Error fetching team data:', error.message);
      return null;
    }
  }

  // Tournament Data
  async getTournaments(status = 'active') {
    try {
      const response = await this.makeRequest('/tournaments', 'GET', { status });
      return response.tournaments || [];
    } catch (error) {
      console.error('Error fetching tournaments:', error.message);
      return [];
    }
  }

  async getTournament(tournamentId) {
    try {
      const response = await this.makeRequest(`/tournaments/${tournamentId}`);
      return response.tournament || null;
    } catch (error) {
      console.error('Error fetching tournament:', error.message);
      return null;
    }
  }

  // Match Data
  async getMatch(matchId) {
    try {
      const response = await this.makeRequest(`/matches/${matchId}`);
      return response.match || null;
    } catch (error) {
      console.error('Error fetching match:', error.message);
      return null;
    }
  }

  async getActiveMatches() {
    try {
      const response = await this.makeRequest('/matches', 'GET', { status: 'active' });
      return response.matches || [];
    } catch (error) {
      console.error('Error fetching active matches:', error.message);
      return [];
    }
  }

  // Leaderboards
  async getLeaderboard(type = 'players', game = 'fortnite', limit = 10) {
    try {
      const response = await this.makeRequest('/leaderboard', 'GET', { 
        type, 
        game, 
        limit 
      });
      
      if (type === 'players') {
        return response.players || [];
      } else if (type === 'teams') {
        return response.teams || [];
      }
      
      return response.leaderboard || [];
    } catch (error) {
      console.error('Error fetching leaderboard:', error.message);
      return [];
    }
  }

  // Fantasy Data
  async getFantasyLeague(leagueId = 'default') {
    try {
      const response = await this.makeRequest(`/fantasy/${leagueId}`);
      return response.league || null;
    } catch (error) {
      console.error('Error fetching fantasy league:', error.message);
      return null;
    }
  }

  async getFantasyPlayer(playerId, leagueId = 'default') {
    try {
      const response = await this.makeRequest(`/fantasy/${leagueId}/players/${playerId}`);
      return response.player || null;
    } catch (error) {
      console.error('Error fetching fantasy player:', error.message);
      return null;
    }
  }

  // Draft Data
  async getDraft(draftId) {
    try {
      const response = await this.makeRequest(`/drafts/${draftId}`);
      return response.draft || null;
    } catch (error) {
      console.error('Error fetching draft:', error.message);
      return null;
    }
  }

  async getActiveDrafts() {
    try {
      const response = await this.makeRequest('/drafts', 'GET', { status: 'active' });
      return response.drafts || [];
    } catch (error) {
      console.error('Error fetching active drafts:', error.message);
      return [];
    }
  }

  // Create/Update Data
  async createPlayer(playerData) {
    try {
      const response = await this.makeRequest('/players', 'POST', playerData);
      return response.player || null;
    } catch (error) {
      console.error('Error creating player:', error.message);
      return null;
    }
  }

  async updatePlayerStats(playerId, statsUpdate) {
    try {
      const response = await this.makeRequest(`/players/${playerId}/stats`, 'PATCH', statsUpdate);
      return response.player || null;
    } catch (error) {
      console.error('Error updating player stats:', error.message);
      return null;
    }
  }

  async createTournament(tournamentData) {
    try {
      const response = await this.makeRequest('/tournaments', 'POST', tournamentData);
      return response.tournament || null;
    } catch (error) {
      console.error('Error creating tournament:', error.message);
      return null;
    }
  }

  // Analytics and Predictions
  async getPlayerPredictions(playerId) {
    try {
      const response = await this.makeRequest(`/analytics/players/${playerId}/predictions`);
      return response.predictions || null;
    } catch (error) {
      console.error('Error fetching player predictions:', error.message);
      return null;
    }
  }

  async getTeamPredictions(teamId, opponentId = null) {
    try {
      const params = { teamId };
      if (opponentId) params.opponentId = opponentId;
      
      const response = await this.makeRequest('/analytics/teams/predictions', 'GET', params);
      return response.predictions || null;
    } catch (error) {
      console.error('Error fetching team predictions:', error.message);
      return null;
    }
  }

  // Health Check
  async healthCheck() {
    try {
      const response = await this.makeRequest('/health');
      return {
        status: 'connected',
        apiUrl: this.apiUrl,
        isLocal: this.isLocalDevelopment(),
        timestamp: new Date().toISOString(),
        response: response
      };
    } catch (error) {
      return {
        status: 'error',
        apiUrl: this.apiUrl,
        isLocal: this.isLocalDevelopment(),
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }

  // Utility method to calculate fantasy points (if not provided by API)
  calculateFantasyPoints(playerStats) {
    const points = {
      kills: (playerStats.kills || 0) * 2,
      wins: (playerStats.wins || 0) * 10,
      kd_bonus: (playerStats.kd || 0) > 2 ? 5 : 0,
      level_bonus: Math.floor((playerStats.level || 0) / 10),
      win_rate_bonus: (playerStats.winRate || 0) > 50 ? 3 : 0,
      rank_bonus: this.getRankBonus(playerStats.rank)
    };

    const total = Object.values(points).reduce((sum, val) => sum + val, 0);

    return {
      breakdown: points,
      total: total,
      calculatedAt: new Date().toISOString()
    };
  }

  getRankBonus(rank) {
    const rankBonuses = {
      'Champion': 20,
      'Diamond': 15,
      'Platinum': 10,
      'Gold': 5,
      'Silver': 2,
      'Bronze': 1,
      'Unranked': 0
    };
    return rankBonuses[rank] || 0;
  }
}

module.exports = new PathGenApiService();
