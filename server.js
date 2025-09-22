const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const commandHandler = require('./commands');
const pathgenApiService = require('./services/pathgenApiService');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    // Check PathGen API connection
    const pathgenHealth = await pathgenApiService.healthCheck();
    
    res.json({ 
      success: true, 
      message: 'PathGen Discord Bot Backend is running',
      timestamp: new Date().toISOString(),
      pathgenApi: pathgenHealth
    });
  } catch (error) {
    res.json({ 
      success: true, 
      message: 'PathGen Discord Bot Backend is running',
      timestamp: new Date().toISOString(),
      pathgenApi: {
        status: 'error',
        error: error.message
      }
    });
  }
});

// Main Discord API endpoint
app.post('/api/discord', async (req, res) => {
  try {
    const { command, playerId, teamId, matchId, draftId, round, discordId } = req.body;

    // Validate required command parameter
    if (!command) {
      return res.json({
        success: false,
        error: "Command is required",
        message: "Please specify a command: stats, predict, fantasy, or draft"
      });
    }

    // Validate command type
    const validCommands = ['stats', 'predict', 'fantasy', 'draft', 'tournaments', 'signup', 'mytournaments'];
    if (!validCommands.includes(command)) {
      return res.json({
        success: false,
        error: `Invalid command: ${command}`,
        message: `Available commands: ${validCommands.join(', ')}`
      });
    }

    // Execute command
    const result = await commandHandler.execute(command, {
      playerId,
      teamId,
      matchId,
      draftId,
      round,
      discordId,
      tournamentId: req.body.tournamentId,
      epicUsername: req.body.epicUsername,
      platform: req.body.platform
    });

    // Always return JSON response
    res.json(result);

  } catch (error) {
    console.error('API Error:', error);
    res.json({
      success: false,
      error: error.message,
      message: "An unexpected error occurred while processing your request"
    });
  }
});

// Catch-all route for unsupported endpoints
app.all('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: "Endpoint not found",
    message: "Use POST /api/discord for bot commands"
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server Error:', error);
  res.status(500).json({
    success: false,
    error: "Internal server error",
    message: "An unexpected error occurred"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🤖 PathGen Discord Bot Backend running on port ${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/api/discord`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
});

module.exports = app;
