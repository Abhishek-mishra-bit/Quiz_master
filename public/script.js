// API Base URL
const API_BASE = '/api/quiz';

// Game State
let gameState = {
    playerId: null,
    playerName: '',
    category: '',
    difficulty: '',
    currentScore: 0,
    currentQuestionIndex: 0,
    questions: [],
    questionsAnswered: 0
};

// DOM Elements
const welcomeScreen = document.getElementById('welcomeScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const setupForm = document.getElementById('setupForm');
const leaderboardContainer = document.getElementById('leaderboardContainer');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadLeaderboard();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    setupForm.addEventListener('submit', handleGameStart);
    document.getElementById('nextButton').addEventListener('click', handleNextQuestion);
    document.getElementById('playAgainButton').addEventListener('click', resetGame);
    document.getElementById('viewLeaderboardButton').addEventListener('click', resetGame);
}

// Load Leaderboard
async function loadLeaderboard() {
    try {
        const response = await fetch(`${API_BASE}/leaderboard`);
        const players = await response.json();
        
        if (players.length === 0) {
            leaderboardContainer.innerHTML = '<p class="loading">No players yet. Be the first!</p>';
            return;
        }
        
        let html = '<div class="leaderboard-table"><table>';
        html += '<thead><tr><th>Rank</th><th>Player</th><th>Score</th><th>Category</th><th>Difficulty</th></tr></thead>';
        html += '<tbody>';
        
        players.forEach((player, index) => {
            html += `
                <tr>
                    <td><span class="rank-number">#${index + 1}</span></td>
                    <td>${player.name}</td>
                    <td>${player.currentScore}</td>
                    <td>${player.category || 'N/A'}</td>
                    <td>${player.difficulty || 'N/A'}</td>
                </tr>
            `;
        });
        
        html += '</tbody></table></div>';
        leaderboardContainer.innerHTML = html;
    } catch (error) {
        console.error('Error loading leaderboard:', error);
        leaderboardContainer.innerHTML = '<p class="loading">Failed to load leaderboard</p>';
    }
}

// Handle Game Start
async function handleGameStart(e) {
    e.preventDefault();
    
    const playerName = document.getElementById('playerName').value.trim();
    const category = document.getElementById('category').value;
    const difficulty = document.getElementById('difficulty').value;
    
    if (!playerName || !category || !difficulty) {
        alert('Please fill in all fields!');
        return;
    }
    
    try {
        // Start game
        const startResponse = await fetch(`${API_BASE}/start`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ playerName, category, difficulty })
        });
        
        const startData = await startResponse.json();
        
        // Get questions
        const questionsResponse = await fetch(`${API_BASE}/questions?category=${category}&difficulty=${difficulty}`);
        const questions = await questionsResponse.json();
        
        if (questions.length === 0) {
            alert('No questions available for this category and difficulty. Please try another combination.');
            return;
        }
        
        // Update game state
        gameState = {
            playerId: startData.playerId,
            playerName,
            category,
            difficulty,
            currentScore: 0,
            currentQuestionIndex: 0,
            questions,
            questionsAnswered: 0
        };
        
        // Show quiz screen
        showScreen('quiz');
        updateScoreBoard();
        displayQuestion();
        
    } catch (error) {
        console.error('Error starting game:', error);
        alert('Failed to start game. Please make sure the server is running and the database is seeded.');
    }
}

// Display Question
function displayQuestion() {
    const question = gameState.questions[gameState.currentQuestionIndex];
    
    if (!question) {
        endGame();
        return;
    }
    
    // Update UI
    document.getElementById('categoryBadge').textContent = question.category;
    document.getElementById('difficultyBadge').textContent = question.difficulty;
    document.getElementById('questionText').textContent = question.questionText;
    
    // Display options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.addEventListener('click', () => handleAnswer(option, question.id));
        optionsContainer.appendChild(button);
    });
    
    // Hide feedback
    document.getElementById('feedbackContainer').classList.add('hidden');
    document.getElementById('questionContainer').style.display = 'block';
}

// Handle Answer
async function handleAnswer(selectedAnswer, questionId) {
    // Disable all option buttons
    const optionButtons = document.querySelectorAll('.option-btn');
    optionButtons.forEach(btn => btn.disabled = true);
    
    try {
        const response = await fetch(`${API_BASE}/evaluate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                playerId: gameState.playerId,
                questionId,
                answer: selectedAnswer
            })
        });
        
        const result = await response.json();
        
        // Update game state
        gameState.currentScore = result.newScore;
        gameState.questionsAnswered = result.questionsAnswered;
        
        // Highlight correct/incorrect answers
        optionButtons.forEach(btn => {
            if (btn.textContent === result.correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.textContent === selectedAnswer && !result.isCorrect) {
                btn.classList.add('incorrect');
            }
        });
        
        // Show feedback
        setTimeout(() => {
            showFeedback(result);
        }, 1000);
        
    } catch (error) {
        console.error('Error evaluating answer:', error);
        alert('Failed to submit answer. Please try again.');
    }
}

// Show Feedback
function showFeedback(result) {
    document.getElementById('questionContainer').style.display = 'none';
    
    const feedbackContainer = document.getElementById('feedbackContainer');
    const feedbackIcon = document.getElementById('feedbackIcon');
    const feedbackComment = document.getElementById('feedbackComment');
    const feedbackPoints = document.getElementById('feedbackPoints');
    const correctAnswerDisplay = document.getElementById('correctAnswerDisplay');
    
    // Set icon
    feedbackIcon.textContent = result.isCorrect ? '✅' : '❌';
    
    // Set comment
    feedbackComment.textContent = result.comment;
    
    // Set points
    const pointsText = result.points > 0 ? `+${result.points}` : result.points;
    feedbackPoints.textContent = `${pointsText} points`;
    feedbackPoints.className = result.points > 0 ? 'feedback-points positive' : 'feedback-points negative';
    
    // Show correct answer if wrong
    if (!result.isCorrect) {
        correctAnswerDisplay.textContent = `Correct answer: ${result.correctAnswer}`;
    } else {
        correctAnswerDisplay.textContent = '';
    }
    
    feedbackContainer.classList.remove('hidden');
    updateScoreBoard();
}

// Handle Next Question
function handleNextQuestion() {
    gameState.currentQuestionIndex++;
    
    if (gameState.currentQuestionIndex >= gameState.questions.length || gameState.questionsAnswered >= 10) {
        endGame();
    } else {
        displayQuestion();
    }
}

// Update Score Board
function updateScoreBoard() {
    document.getElementById('playerNameDisplay').textContent = gameState.playerName;
    document.getElementById('scoreDisplay').textContent = gameState.currentScore;
    document.getElementById('questionCounter').textContent = `${gameState.questionsAnswered}/10`;
}

// End Game
async function endGame() {
    try {
        const response = await fetch(`${API_BASE}/score/${gameState.playerId}`);
        const finalData = await response.json();
        
        // Update results screen
        document.getElementById('finalScore').textContent = finalData.score;
        document.getElementById('correctCount').textContent = `${finalData.correctAnswers}/10`;
        document.getElementById('accuracy').textContent = `${finalData.accuracy}%`;
        document.getElementById('rankMessage').textContent = finalData.message;
        
        // Set rank badge emoji
        let rankEmoji = '🏆';
        if (finalData.score >= 80) {
            rankEmoji = '👑';
        } else if (finalData.score >= 50) {
            rankEmoji = '🎓';
        } else {
            rankEmoji = '📚';
        }
        document.getElementById('rankBadge').textContent = rankEmoji;
        
        // Show results screen
        showScreen('results');
        
    } catch (error) {
        console.error('Error getting final score:', error);
        alert('Failed to load final results.');
    }
}

// Reset Game
function resetGame() {
    gameState = {
        playerId: null,
        playerName: '',
        category: '',
        difficulty: '',
        currentScore: 0,
        currentQuestionIndex: 0,
        questions: [],
        questionsAnswered: 0
    };
    
    setupForm.reset();
    loadLeaderboard();
    showScreen('welcome');
}

// Show Screen
function showScreen(screen) {
    welcomeScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
    
    switch(screen) {
        case 'welcome':
            welcomeScreen.classList.add('active');
            break;
        case 'quiz':
            quizScreen.classList.add('active');
            break;
        case 'results':
            resultsScreen.classList.add('active');
            break;
    }
}
