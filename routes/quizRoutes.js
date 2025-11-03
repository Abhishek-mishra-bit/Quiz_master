import express from 'express';
import {
  getCategories,
  startGame,
  getQuestions,
  evaluateAnswer,
  getFinalScore,
  getLeaderboard
} from '../controllers/quizController.js';

const router = express.Router();

// Get all available categories
router.get('/categories', getCategories);

// Start a new game
router.post('/start', startGame);

// Get questions for a specific category and difficulty
router.get('/questions', getQuestions);

// Evaluate an answer
router.post('/evaluate', evaluateAnswer);

// Get final score
router.get('/score/:playerId', getFinalScore);

// Get leaderboard
router.get('/leaderboard', getLeaderboard);

export default router;
