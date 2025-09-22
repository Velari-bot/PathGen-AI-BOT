// Tournament Service for PathGen Discord Bot
const pathgenApiService = require('./pathgenApiService');
const discordService = require('./discordService');

class TournamentService {
  constructor() {
    this.timezone = 'America/New_York'; // EST/EDT
    this.tournamentDay = 6; // Saturday (0 = Sunday, 6 = Saturday)
    this.tournamentHour = 18; // 6 PM
    this.tournamentMinute = 0; // 0 minutes
    this.startDate = new Date('2024-10-03T18:00:00-04:00'); // Oct 3, 2024 6 PM EST
    this.registrations = new Map(); // In-memory storage for registrations
  }

  // Generate tournament dates (every Saturday at 6 PM EST)
  generateTournamentDates(count = 12) {
    const dates = [];
    const now = new Date();
    
    // Find the next Saturday at 6 PM EST
    let nextSaturday = new Date(this.startDate);
    
    // If the start date is in the past, find the next Saturday
    if (nextSaturday < now) {
      nextSaturday = new Date();
      const daysUntilSaturday = (6 - nextSaturday.getDay()) % 7;
      if (daysUntilSaturday === 0 && nextSaturday.getHours() >= 18) {
        // If it's Saturday and past 6 PM, go to next Saturday
        nextSaturday.setDate(nextSaturday.getDate() + 7);
      } else {
        nextSaturday.setDate(nextSaturday.getDate() + daysUntilSaturday);
      }
      nextSaturday.setHours(18, 0, 0, 0); // Set to 6 PM
    }
    
    for (let i = 0; i < count; i++) {
      const tournamentDate = new Date(nextSaturday);
      tournamentDate.setDate(nextSaturday.getDate() + (i * 7)); // Add 7 days for each week
      
      dates.push({
        id: `tournament_${this.formatDateId(tournamentDate)}`,
        date: tournamentDate,
        dateString: this.formatDateString(tournamentDate),
        timeString: this.formatTimeString(tournamentDate),
        fullDateTime: this.formatFullDateTime(tournamentDate),
        isPast: tournamentDate < now,
        isToday: this.isSameDay(tournamentDate, now),
        isUpcoming: tournamentDate > now,
        weekNumber: i + 1,
        registrationOpen: this.isRegistrationOpen(tournamentDate),
        maxPlayers: 100, // Default max players
        currentPlayers: 0, // Will be updated from API
        entryFee: 0, // Free tournaments
        prizePool: 0, // Will be calculated based on participants
        game: 'fortnite',
        format: 'solo',
        description: 'Weekly PathGen Tournament'
      });
    }
    
    return dates;
  }

  // Get available tournaments for signup
  async getAvailableTournaments() {
    try {
      // Get tournaments from PathGen API first
      const apiTournaments = await pathgenApiService.getTournaments('upcoming');
      
      if (apiTournaments && apiTournaments.length > 0) {
        return apiTournaments.map(tournament => ({
          id: tournament.id,
          date: new Date(tournament.date),
          dateString: this.formatDateString(new Date(tournament.date)),
          timeString: this.formatTimeString(new Date(tournament.date)),
          fullDateTime: this.formatFullDateTime(new Date(tournament.date)),
          isPast: new Date(tournament.date) < new Date(),
          isToday: this.isSameDay(new Date(tournament.date), new Date()),
          isUpcoming: new Date(tournament.date) > new Date(),
          weekNumber: tournament.weekNumber || 1,
          registrationOpen: tournament.registrationOpen !== false,
          maxPlayers: tournament.maxPlayers || 100,
          currentPlayers: tournament.currentPlayers || 0,
          entryFee: tournament.entryFee || 0,
          prizePool: tournament.prizePool || 0,
          game: tournament.game || 'fortnite',
          format: tournament.format || 'solo',
          description: tournament.description || 'Weekly PathGen Tournament'
        }));
      }
      
      // Fallback to generated dates if API doesn't have tournaments
      const generatedTournaments = this.generateTournamentDates(8);
      console.log('Generated tournaments:', generatedTournaments.length);
      console.log('Generated tournament details:', generatedTournaments.map(t => ({
        id: t.id,
        date: t.dateString,
        isUpcoming: t.isUpcoming,
        registrationOpen: t.registrationOpen
      })));
      
      const availableTournaments = generatedTournaments.filter(t => t.isUpcoming && t.registrationOpen);
      console.log('Available tournaments after filtering:', availableTournaments.length);
      return availableTournaments;
    } catch (error) {
      console.error('Error getting available tournaments:', error);
      // Return generated dates as fallback
      const generatedTournaments = this.generateTournamentDates(8);
      return generatedTournaments.filter(t => t.isUpcoming && t.registrationOpen);
    }
  }

  // Check if registration is open for a tournament
  isRegistrationOpen(tournamentDate) {
    const now = new Date();
    const registrationDeadline = new Date(tournamentDate);
    registrationDeadline.setHours(registrationDeadline.getHours() - 2); // Close 2 hours before tournament
    
    return now < registrationDeadline;
  }

  // Sign up player for tournament
  async signupPlayer(playerId, tournamentId, playerData = {}) {
    try {
      // Check if tournament exists and registration is open
      const tournaments = await this.getAvailableTournaments();
      const tournament = tournaments.find(t => t.id === tournamentId);
      
      if (!tournament) {
        return {
          success: false,
          error: 'Tournament not found',
          message: 'The selected tournament does not exist or is not available for signup'
        };
      }
      
      if (!tournament.registrationOpen) {
        return {
          success: false,
          error: 'Registration closed',
          message: `Registration for this tournament closed at ${this.formatTimeString(new Date(tournament.date.getTime() - 2 * 60 * 60 * 1000))}`
        };
      }
      
      if (tournament.currentPlayers >= tournament.maxPlayers) {
        return {
          success: false,
          error: 'Tournament full',
          message: 'This tournament has reached its maximum capacity'
        };
      }
      
      // Create signup data
      const signupData = {
        playerId: playerId,
        tournamentId: tournamentId,
        playerName: playerData.name || playerId,
        discordId: playerData.discordId,
        epicUsername: playerData.epicUsername || playerId,
        platform: playerData.platform || 'pc',
        signupTime: new Date().toISOString(),
        status: 'registered'
      };
      
      // Try to save to PathGen API
      try {
        const apiResponse = await pathgenApiService.makeRequest(`/tournaments/${tournamentId}/signups`, 'POST', signupData);
        
        if (apiResponse) {
          // Send Discord notification
          await this.sendSignupNotification(signupData, tournament);
          
          return {
            success: true,
            tournament: tournament,
            signup: signupData,
            message: `✅ Successfully registered for ${tournament.dateString} at ${tournament.timeString} EST!`
          };
        }
      } catch (apiError) {
        console.error('PathGen API signup failed, using local storage:', apiError);
      }
      
      // Fallback: Store locally
      const registrationKey = `${playerId}_${tournamentId}`;
      signupData.tournament = tournament; // Store tournament info with registration
      this.registrations.set(registrationKey, signupData);
      
      return {
        success: true,
        tournament: tournament,
        signup: signupData,
        message: `✅ Successfully registered for ${tournament.dateString} at ${tournament.timeString} EST! (Local registration)`
      };
      
    } catch (error) {
      console.error('Error in signupPlayer:', error);
      return {
        success: false,
        error: error.message,
        message: 'Failed to register for tournament'
      };
    }
  }

  // Send Discord notification for signup
  async sendSignupNotification(signupData, tournament) {
    try {
      const embed = {
        title: '🎮 Tournament Registration',
        description: `**${signupData.playerName}** has registered for a tournament!`,
        color: 0x00D084,
        fields: [
          {
            name: '📅 Tournament Date',
            value: tournament.fullDateTime,
            inline: true
          },
          {
            name: '👤 Player',
            value: `${signupData.playerName} (${signupData.epicUsername})`,
            inline: true
          },
          {
            name: '🎮 Platform',
            value: signupData.platform.toUpperCase(),
            inline: true
          },
          {
            name: '👥 Current Players',
            value: `${tournament.currentPlayers + 1}/${tournament.maxPlayers}`,
            inline: true
          },
          {
            name: '🏆 Format',
            value: tournament.format || 'Solo',
            inline: true
          },
          {
            name: '💰 Entry Fee',
            value: tournament.entryFee > 0 ? `$${tournament.entryFee}` : 'Free',
            inline: true
          }
        ],
        timestamp: new Date().toISOString(),
        footer: {
          text: 'PathGen Tournament System',
          icon_url: 'https://pathgen.online/logo.png'
        }
      };

      await discordService.sendWebhook('tournament', embed, '🎯 **NEW TOURNAMENT REGISTRATION** 🎯');
    } catch (error) {
      console.error('Error sending signup notification:', error);
    }
  }

  // Get player's tournament registrations
  async getPlayerRegistrations(playerId) {
    try {
      // Try PathGen API first
      const apiResponse = await pathgenApiService.makeRequest(`/players/${playerId}/tournaments`);
      if (apiResponse && apiResponse.registrations) {
        return apiResponse.registrations;
      }
    } catch (error) {
      console.error('Error getting player registrations from API:', error);
    }
    
    // Check local storage
    const playerRegistrations = [];
    for (const [key, registration] of this.registrations) {
      if (registration.playerId === playerId) {
        playerRegistrations.push(registration);
      }
    }
    
    return playerRegistrations;
  }

  // Format date for ID
  formatDateId(date) {
    return date.toISOString().split('T')[0].replace(/-/g, '');
  }

  // Format date string
  formatDateString(date) {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: this.timezone
    });
  }

  // Format time string
  formatTimeString(date) {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: this.timezone,
      timeZoneName: 'short'
    });
  }

  // Format full date and time
  formatFullDateTime(date) {
    return `${this.formatDateString(date)} at ${this.formatTimeString(date)}`;
  }

  // Check if two dates are the same day
  isSameDay(date1, date2) {
    return date1.toDateString() === date2.toDateString();
  }

  // Get next tournament date
  getNextTournament() {
    const tournaments = this.generateTournamentDates(12);
    return tournaments.find(t => t.isUpcoming && t.registrationOpen) || tournaments[0];
  }

  // Get tournament by ID
  async getTournamentById(tournamentId) {
    try {
      const tournaments = await this.getAvailableTournaments();
      return tournaments.find(t => t.id === tournamentId);
    } catch (error) {
      console.error('Error getting tournament by ID:', error);
      return null;
    }
  }
}

module.exports = new TournamentService();
