const questions = [
    {
        question: "Who directed the movie 'Titanic'?",
        options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Martin Scorsese"],
        correct: 1
    },
    {
        question: "Which actor played Iron Man in the Marvel Cinematic Universe?",
        options: ["Chris Evans", "Mark Ruffalo", "Robert Downey Jr.", "Chris Hemsworth"],
        correct: 2
    },
    {
        question: "What is the highest-grossing film of all time (as of 2024)?",
        options: ["Avengers: Endgame", "Avatar", "Titanic", "Star Wars: The Force Awakens"],
        correct: 1
    },
    {
        question: "Which movie won the first Academy Award for Best Animated Feature?",
        options: ["Toy Story", "Shrek", "Finding Nemo", "The Incredibles"],
        correct: 1
    },
    {
        question: "Who played Jack Dawson in 'Titanic'?",
        options: ["Brad Pitt", "Johnny Depp", "Leonardo DiCaprio", "Tom Cruise"],
        correct: 2
    },
    {
        question: "Which film franchise features a character named Luke Skywalker?",
        options: ["Star Trek", "Star Wars", "Guardians of the Galaxy", "The Matrix"],
        correct: 1
    },
    {
        question: "Who directed 'The Dark Knight' trilogy?",
        options: ["Zack Snyder", "Tim Burton", "Christopher Nolan", "Joss Whedon"],
        correct: 2
    },
    {
        question: "Which actress won an Oscar for her role in 'La La Land'?",
        options: ["Jennifer Lawrence", "Emma Stone", "Natalie Portman", "Anne Hathaway"],
        correct: 1
    },
    {
        question: "What is the name of the fictional African country in 'Black Panther'?",
        options: ["Zamunda", "Wakanda", "Genovia", "Latveria"],
        correct: 1
    },
    {
        question: "Which movie features the quote 'I'll be back'?",
        options: ["Die Hard", "Terminator", "Rambo", "Predator"],
        correct: 1
    },
    {
        question: "Who played Forrest Gump?",
        options: ["Tom Hanks", "Kevin Costner", "Denzel Washington", "Mel Gibson"],
        correct: 0
    },
    {
        question: "Which animated movie features a clownfish searching for his son?",
        options: ["Shark Tale", "Finding Nemo", "The Little Mermaid", "Moana"],
        correct: 1
    },
    {
        question: "What year was the first 'Jurassic Park' movie released?",
        options: ["1990", "1993", "1996", "1999"],
        correct: 1
    },
    {
        question: "Who directed 'Pulp Fiction'?",
        options: ["Quentin Tarantino", "Coen Brothers", "David Fincher", "Spike Lee"],
        correct: 0
    },
    {
        question: "Which actress played Katniss Everdeen in 'The Hunger Games'?",
        options: ["Kristen Stewart", "Shailene Woodley", "Jennifer Lawrence", "Emma Watson"],
        correct: 2
    },
    {
        question: "What is the name of the wizarding school in the Harry Potter series?",
        options: ["Beauxbatons", "Durmstrang", "Hogwarts", "Ilvermorny"],
        correct: 2
    },
    {
        question: "Which movie won the most Oscars in history?",
        options: ["Titanic", "Ben-Hur", "The Lord of the Rings: The Return of the King", "All of the above"],
        correct: 3
    },
    {
        question: "Who played the Joker in 'The Dark Knight' (2008)?",
        options: ["Jared Leto", "Joaquin Phoenix", "Heath Ledger", "Jack Nicholson"],
        correct: 2
    },
    {
        question: "Which Pixar movie is set inside the mind of an 11-year-old girl?",
        options: ["Soul", "Inside Out", "Coco", "Up"],
        correct: 1
    },
    {
        question: "Who is known as the 'King of Hollywood'?",
        options: ["Cary Grant", "Clark Gable", "Humphrey Bogart", "James Stewart"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let answered = false;
let userAnswers = new Array(questions.length).fill(null);
let timerInterval = null;
let timeLeft = 30;
const TIME_PER_QUESTION = 30;

const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const questionCounter = document.getElementById('questionCounter');
const scoreDisplay = document.getElementById('scoreDisplay');
const progressFill = document.getElementById('progressFill');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const resultBox = document.getElementById('resultBox');
const finalScore = document.getElementById('finalScore');
const totalQuestions = document.getElementById('totalQuestions');
const resultMessage = document.getElementById('resultMessage');
const restartBtn = document.getElementById('restartBtn');
const homeBtn = document.getElementById('homeBtn');
const timerValue = document.getElementById('timerValue');
const timerFill = document.getElementById('timerFill');
const leaderboardBtn = document.getElementById('leaderboardBtn');
const leaderboardModal = document.getElementById('leaderboardModal');
const modalClose = document.getElementById('modalClose');
const leaderboardList = document.getElementById('leaderboardList');
const playerName = document.getElementById('playerName');
const saveScoreBtn = document.getElementById('saveScoreBtn');
const nameInputContainer = document.getElementById('nameInputContainer');
const confettiCanvas = document.getElementById('confettiCanvas');

const CATEGORY = 'hollywood';

function playSound(type) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        if (type === 'correct') {
            oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime);
            oscillator.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2);
            gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.4);
        } else if (type === 'incorrect') {
            oscillator.frequency.setValueAtTime(200, audioCtx.currentTime);
            oscillator.frequency.setValueAtTime(150, audioCtx.currentTime + 0.15);
            gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.3);
        } else if (type === 'tick') {
            oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
            gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.05);
        } else if (type === 'finish') {
            oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime);
            oscillator.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.15);
            oscillator.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.3);
            oscillator.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.45);
            gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.8);
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.8);
        }
    } catch (e) {
        console.log('Audio not supported');
    }
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = TIME_PER_QUESTION;
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 5 && timeLeft > 0) {
            playSound('tick');
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

function updateTimerDisplay() {
    timerValue.textContent = timeLeft;
    const percentage = (timeLeft / TIME_PER_QUESTION) * 100;
    timerFill.style.width = `${percentage}%`;
    
    timerValue.classList.remove('timer-warning', 'timer-danger');
    timerFill.classList.remove('timer-warning', 'timer-danger');
    
    if (timeLeft <= 10) {
        timerValue.classList.add('timer-danger');
        timerFill.classList.add('timer-danger');
    } else if (timeLeft <= 20) {
        timerValue.classList.add('timer-warning');
        timerFill.classList.add('timer-warning');
    }
}

function stopTimer() {
    clearInterval(timerInterval);
}

function handleTimeUp() {
    if (!answered) {
        answered = true;
        userAnswers[currentQuestion] = -1;
        
        const q = questions[currentQuestion];
        const buttons = optionsContainer.querySelectorAll('.option-btn');
        
        buttons.forEach((btn, i) => {
            btn.disabled = true;
            if (i === q.correct) {
                btn.classList.add('correct');
            }
        });
        
        playSound('incorrect');
        updateUI();
    }
}

function loadQuestion() {
    answered = userAnswers[currentQuestion] !== null;
    selectedOption = userAnswers[currentQuestion];
    
    const q = questions[currentQuestion];
    questionText.textContent = q.question;
    
    optionsContainer.innerHTML = '';
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => selectOption(index);
        
        if (answered) {
            if (index === q.correct) {
                btn.classList.add('correct');
            } else if (index === selectedOption && index !== q.correct) {
                btn.classList.add('incorrect');
            }
            btn.disabled = true;
        } else if (index === selectedOption) {
            btn.classList.add('selected');
        }
        
        optionsContainer.appendChild(btn);
    });
    
    if (!answered) {
        startTimer();
    } else {
        stopTimer();
        timerValue.textContent = '--';
        timerFill.style.width = '0%';
    }
    
    updateUI();
}

function selectOption(index) {
    if (answered) return;
    
    stopTimer();
    selectedOption = index;
    answered = true;
    userAnswers[currentQuestion] = index;
    
    const q = questions[currentQuestion];
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correct) {
            btn.classList.add('correct');
        } else if (i === index && i !== q.correct) {
            btn.classList.add('incorrect');
        }
    });
    
    if (index === q.correct) {
        score++;
        playSound('correct');
    } else {
        playSound('incorrect');
    }
    
    updateUI();
}

function updateUI() {
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    scoreDisplay.textContent = `Score: ${score}`;
    
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    
    prevBtn.disabled = currentQuestion === 0;
    
    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = 'Finish';
        nextBtn.disabled = !answered;
    } else {
        nextBtn.textContent = 'Next';
        nextBtn.disabled = !answered;
    }
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function showResults() {
    stopTimer();
    playSound('finish');
    document.querySelector('.quiz-container').style.display = 'none';
    resultBox.classList.remove('hidden');
    
    finalScore.textContent = score;
    totalQuestions.textContent = questions.length;
    
    const percentage = (score / questions.length) * 100;
    let message = '';
    if (percentage === 100) {
        message = 'Perfect! You are a Hollywood expert!';
    } else if (percentage >= 80) {
        message = 'Great job! You know your movies!';
    } else if (percentage >= 60) {
        message = 'Good effort! Keep watching classics!';
    } else if (percentage >= 40) {
        message = 'Not bad! Time for a movie marathon!';
    } else {
        message = 'Keep practicing! Hollywood has so much to offer!';
    }
    resultMessage.textContent = message;
    
    if (percentage >= 80) {
        startConfetti();
    }
    
    nameInputContainer.style.display = 'flex';
    playerName.value = '';
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedOption = null;
    answered = false;
    userAnswers = new Array(questions.length).fill(null);
    
    stopConfetti();
    document.querySelector('.quiz-container').style.display = 'block';
    resultBox.classList.add('hidden');
    
    loadQuestion();
}

function goHome() {
    window.location.href = '../home page/index.html';
}

function getLeaderboard() {
    const data = localStorage.getItem(`leaderboard_${CATEGORY}`);
    return data ? JSON.parse(data) : [];
}

function saveLeaderboard(entries) {
    localStorage.setItem(`leaderboard_${CATEGORY}`, JSON.stringify(entries));
}

function addLeaderboardEntry(name, score, total) {
    const entries = getLeaderboard();
    const percentage = Math.round((score / total) * 100);
    entries.push({
        name: name || 'Anonymous',
        score: score,
        total: total,
        percentage: percentage,
        date: new Date().toLocaleDateString()
    });
    entries.sort((a, b) => b.percentage - a.percentage);
    saveLeaderboard(entries.slice(0, 10));
}

function renderLeaderboard() {
    const entries = getLeaderboard();
    leaderboardList.innerHTML = '';
    
    if (entries.length === 0) {
        leaderboardList.innerHTML = '<p class="no-entries">No scores yet. Be the first!</p>';
        return;
    }
    
    const table = document.createElement('table');
    table.className = 'leaderboard-table';
    table.innerHTML = `
        <thead>
            <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Score</th>
                <th>Date</th>
            </tr>
        </thead>
        <tbody>
            ${entries.map((entry, i) => `
                <tr class="${i < 3 ? 'top-rank rank-' + (i + 1) : ''}">
                    <td>${i + 1}</td>
                    <td>${entry.name}</td>
                    <td>${entry.score}/${entry.total} (${entry.percentage}%)</td>
                    <td>${entry.date}</td>
                </tr>
            `).join('')}
        </tbody>
    `;
    leaderboardList.appendChild(table);
}

function openLeaderboard() {
    renderLeaderboard();
    leaderboardModal.classList.remove('hidden');
}

function closeLeaderboard() {
    leaderboardModal.classList.add('hidden');
}

function handleSaveScore() {
    const name = playerName.value.trim();
    if (!name) {
        playerName.style.borderColor = '#ef4444';
        setTimeout(() => playerName.style.borderColor = '', 1000);
        return;
    }
    
    addLeaderboardEntry(name, score, questions.length);
    nameInputContainer.style.display = 'none';
    openLeaderboard();
}

let confettiAnimation = null;
let confettiParticles = [];

function startConfetti() {
    confettiCanvas.style.display = 'block';
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    
    const colors = ['#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe', '#f59e0b', '#10b981', '#ec4899', '#6366f1'];
    confettiParticles = [];
    
    for (let i = 0; i < 150; i++) {
        confettiParticles.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 4 - 2
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        
        confettiParticles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;
            
            if (p.y > confettiCanvas.height) {
                p.y = -10;
                p.x = Math.random() * confettiCanvas.width;
            }
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        });
        
        confettiAnimation = requestAnimationFrame(animate);
    }
    
    animate();
}

function stopConfetti() {
    if (confettiAnimation) {
        cancelAnimationFrame(confettiAnimation);
        confettiAnimation = null;
    }
    confettiParticles = [];
    confettiCanvas.style.display = 'none';
    const ctx = confettiCanvas.getContext('2d');
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}

window.addEventListener('resize', () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
});

nextBtn.addEventListener('click', nextQuestion);
prevBtn.addEventListener('click', prevQuestion);
restartBtn.addEventListener('click', restartQuiz);
homeBtn.addEventListener('click', goHome);
leaderboardBtn.addEventListener('click', openLeaderboard);
modalClose.addEventListener('click', closeLeaderboard);
leaderboardModal.addEventListener('click', (e) => {
    if (e.target === leaderboardModal) closeLeaderboard();
});
saveScoreBtn.addEventListener('click', handleSaveScore);
playerName.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSaveScore();
});

loadQuestion();
