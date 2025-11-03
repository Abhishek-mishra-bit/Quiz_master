import Question from '../models/Question.js';
import Player from '../models/Player.js';
import sequelize from '../config/database.js';
import { Op } from 'sequelize';

// Scoring system
const SCORING = {
  Easy: { correct: 5, wrong: -2 },
  Medium: { correct: 10, wrong: -5 },
  Hard: { correct: 15, wrong: -7 }
};

// Witty responses
const RESPONSES = {
  correct: [
    "Well, someone paid attention in school!",
    "Look at you, showing off that big brain!",
    "Correct! I'm almost impressed.",
    "Right answer! Don't let it go to your head.",
    "Nailed it! Even a broken clock is right twice a day.",
    "Bingo! You're on fire... or just lucky."
  ],
  wrong: [
    "Close... if we were grading on imagination.",
    "Swing and a miss! Better luck next time.",
    "Ouch. That's not even in the ballpark.",
    "Wrong! But hey, participation counts, right?",
    "Nope! Did you even read the question?",
    "Incorrect. I expected better... actually, no I didn't."
  ]
};

// Get random witty comment
const commentOnAnswer = (isCorrect) => {
  const comments = isCorrect ? RESPONSES.correct : RESPONSES.wrong;
  return comments[Math.floor(Math.random() * comments.length)];
};

// Get available categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Question.findAll({
      attributes: ['category'],
      group: ['category']
    });
    res.json(categories.map(c => c.category));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Start a new game
export const startGame = async (req, res) => {
  try {
    const { playerName, category, difficulty } = req.body;
    
    const player = await Player.create({
      name: playerName,
      category,
      difficulty,
      currentScore: 0,
      questionsAnswered: 0,
      correctAnswers: 0
    });

    res.json({ 
      playerId: player.id,
      message: `Alright ${playerName}, let's see what you've got! Prepare for ${difficulty} ${category} questions.`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get questions for the quiz
export const getQuestions = async (req, res) => {
  try {
    const { category, difficulty } = req.query;
    
    const questions = await Question.findAll({
      where: {
        category,
        difficulty
      },
      order: sequelize.random(),
      limit: 10
    });

    // Don't send the correct answer to the client
    const questionsForClient = questions.map(q => ({
      id: q.id,
      questionText: q.questionText,
      category: q.category,
      difficulty: q.difficulty,
      options: [q.option1, q.option2, q.option3, q.option4].sort(() => Math.random() - 0.5)
    }));

    res.json(questionsForClient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Evaluate an answer
export const evaluateAnswer = async (req, res) => {
  try {
    const { playerId, questionId, answer } = req.body;

    const player = await Player.findByPk(playerId);
    const question = await Question.findByPk(questionId);

    if (!player || !question) {
      return res.status(404).json({ error: 'Player or question not found' });
    }

    const isCorrect = answer === question.correctAnswer;
    const difficulty = question.difficulty;
    const points = isCorrect ? SCORING[difficulty].correct : SCORING[difficulty].wrong;

    // Update player score
    player.currentScore += points;
    player.questionsAnswered += 1;
    if (isCorrect) player.correctAnswers += 1;
    await player.save();

    const comment = commentOnAnswer(isCorrect);

    res.json({
      isCorrect,
      correctAnswer: question.correctAnswer,
      points,
      newScore: player.currentScore,
      comment,
      questionsAnswered: player.questionsAnswered
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get final score and rank
export const getFinalScore = async (req, res) => {
  try {
    const { playerId } = req.params;
    const player = await Player.findByPk(playerId);

    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }

    let rank, message;
    if (player.currentScore >= 80) {
      rank = "Quiz Royalty";
      message = "Quiz Royalty has arrived! 👑";
    } else if (player.currentScore >= 50) {
      rank = "Quiz Master in Training";
      message = "Quiz Master in training. Not bad, not bad at all.";
    } else {
      rank = "Novice";
      message = "Better luck next time, genius. 😏";
    }

    res.json({
      playerName: player.name,
      score: player.currentScore,
      questionsAnswered: player.questionsAnswered,
      correctAnswers: player.correctAnswers,
      accuracy: Math.round((player.correctAnswers / player.questionsAnswered) * 100),
      rank,
      message
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get leaderboard
export const getLeaderboard = async (req, res) => {
  try {
    const topPlayers = await Player.findAll({
      order: [['currentScore', 'DESC']],
      limit: 10,
      attributes: ['name', 'currentScore', 'correctAnswers', 'questionsAnswered', 'category', 'difficulty']
    });

    res.json(topPlayers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
