// Firebase Admin Service for PathGen Discord Bot
const admin = require('firebase-admin');

class FirebaseService {
  constructor() {
    this.initialized = false;
    this.initializeFirebase();
  }

  initializeFirebase() {
    try {
      if (!admin.apps.length) {
        // Check if Firebase is properly configured
        if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !process.env.FIREBASE_PRIVATE_KEY) {
          console.log('⚠️ Firebase not configured, using local database only');
          this.initialized = false;
          return;
        }

        const serviceAccount = {
          type: "service_account",
          project_id: process.env.FIREBASE_PROJECT_ID,
          private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID || "default",
          private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
          client_email: process.env.FIREBASE_CLIENT_EMAIL,
          client_id: process.env.FIREBASE_CLIENT_ID || "default",
          auth_uri: "https://accounts.google.com/o/oauth2/auth",
          token_uri: "https://oauth2.googleapis.com/token",
          auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs"
        };

        admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
          databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}-default-rtdb.firebaseio.com`
        });

        this.db = admin.firestore();
        this.auth = admin.auth();
        this.initialized = true;
        console.log('✅ Firebase Admin initialized successfully');
      }
    } catch (error) {
      console.error('❌ Firebase initialization failed:', error.message);
      console.log('⚠️ Continuing with local database only');
      this.initialized = false;
    }
  }

  // Player Management
  async savePlayer(playerId, playerData) {
    if (!this.initialized) return null;
    
    try {
      const docRef = this.db.collection('players').doc(playerId);
      await docRef.set({
        ...playerData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      
      return playerData;
    } catch (error) {
      console.error('Error saving player:', error);
      return null;
    }
  }

  async getPlayer(playerId) {
    if (!this.initialized) return null;
    
    try {
      const doc = await this.db.collection('players').doc(playerId).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    } catch (error) {
      console.error('Error getting player:', error);
      return null;
    }
  }

  async getPlayerByDiscordId(discordId) {
    if (!this.initialized) return null;
    
    try {
      const snapshot = await this.db.collection('players')
        .where('discordId', '==', discordId)
        .limit(1)
        .get();
      
      if (snapshot.empty) return null;
      
      const doc = snapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    } catch (error) {
      console.error('Error getting player by Discord ID:', error);
      return null;
    }
  }

  // Tournament Management
  async saveTournament(tournamentId, tournamentData) {
    if (!this.initialized) return null;
    
    try {
      const docRef = this.db.collection('tournaments').doc(tournamentId);
      await docRef.set({
        ...tournamentData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      
      return tournamentData;
    } catch (error) {
      console.error('Error saving tournament:', error);
      return null;
    }
  }

  async getTournament(tournamentId) {
    if (!this.initialized) return null;
    
    try {
      const doc = await this.db.collection('tournaments').doc(tournamentId).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    } catch (error) {
      console.error('Error getting tournament:', error);
      return null;
    }
  }

  // Match Management
  async saveMatch(matchId, matchData) {
    if (!this.initialized) return null;
    
    try {
      const docRef = this.db.collection('matches').doc(matchId);
      await docRef.set({
        ...matchData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      
      return matchData;
    } catch (error) {
      console.error('Error saving match:', error);
      return null;
    }
  }

  // Leaderboards
  async getTopPlayers(limit = 10) {
    if (!this.initialized) return [];
    
    try {
      const snapshot = await this.db.collection('players')
        .orderBy('fantasyPoints', 'desc')
        .limit(limit)
        .get();
      
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting top players:', error);
      return [];
    }
  }

  async getTopTeams(limit = 10) {
    if (!this.initialized) return [];
    
    try {
      const snapshot = await this.db.collection('teams')
        .orderBy('fantasyPoints', 'desc')
        .limit(limit)
        .get();
      
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting top teams:', error);
      return [];
    }
  }

  // Stats Tracking
  async updatePlayerStats(playerId, statsUpdate) {
    if (!this.initialized) return null;
    
    try {
      const docRef = this.db.collection('players').doc(playerId);
      await docRef.update({
        ...statsUpdate,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      
      return true;
    } catch (error) {
      console.error('Error updating player stats:', error);
      return false;
    }
  }

  // User Authentication
  async verifyDiscordUser(discordId, userData) {
    if (!this.initialized) return null;
    
    try {
      // Create or update user in Firebase Auth
      let userRecord;
      try {
        userRecord = await this.auth.getUserByEmail(`${discordId}@discord.pathgen.com`);
      } catch {
        userRecord = await this.auth.createUser({
          uid: discordId,
          email: `${discordId}@discord.pathgen.com`,
          displayName: userData.username,
          disabled: false
        });
      }
      
      // Save user data to Firestore
      await this.db.collection('users').doc(discordId).set({
        ...userData,
        firebaseUid: userRecord.uid,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      
      return userRecord;
    } catch (error) {
      console.error('Error verifying Discord user:', error);
      return null;
    }
  }
}

module.exports = new FirebaseService();
