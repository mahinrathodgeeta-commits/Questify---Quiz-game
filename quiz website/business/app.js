const questions = [
    {
        question: "Who is known as the father of modern economics?",
        options: ["Adam Smith", "John Maynard Keynes", "Karl Marx", "Milton Friedman"],
        correct: 0
    },
    {
        question: "What does IPO stand for in business?",
        options: ["International Product Order", "Initial Public Offering", "Internal Profit Objective", "Investment Portfolio Option"],
        correct: 1
    },
    {
        question: "Which company is the world's largest retailer by revenue?",
        options: ["Amazon", "Walmart", "Costco", "Target"],
        correct: 1
    },
    {
        question: "What is the primary function of the Federal Reserve?",
        options: ["Collect taxes", "Manage monetary policy", "Regulate stock markets", "Issue bonds"],
        correct: 1
    },
    {
        question: "Which term describes a market with a single seller?",
        options: ["Oligopoly", "Monopoly", "Perfect competition", "Monopsony"],
        correct: 1
    },
    {
        question: "Who founded Microsoft alongside Bill Gates?",
        options: ["Steve Jobs", "Paul Allen", "Steve Wozniak", "Larry Page"],
        correct: 1
    },
    {
        question: "What does GDP stand for?",
        options: ["Gross Domestic Product", "Global Development Plan", "General Data Protection", "Gross Domestic Profit"],
        correct: 0
    },
    {
        question: "Which stock exchange is the largest in the world by market capitalization?",
        options: ["London Stock Exchange", "Tokyo Stock Exchange", "New York Stock Exchange", "NASDAQ"],
        correct: 2
    },
    {
        question: "What is a bull market?",
        options: ["A declining market", "A stable market", "A rising market", "A volatile market"],
        correct: 2
    },
    {
        question: "Which company owns Instagram?",
        options: ["Google", "Twitter", "Meta (Facebook)", "Snap Inc."],
        correct: 2
    },
    {
        question: "What is the world's most valuable brand as of recent years?",
        options: ["Apple", "Google", "Amazon", "Microsoft"],
        correct: 0
    },
    {
        question: "What does ROI stand for?",
        options: ["Rate of Interest", "Return on Investment", "Revenue on Income", "Risk of Inflation"],
        correct: 1
    },
    {
        question: "Which car company became the first to reach a $1 trillion market cap?",
        options: ["Toyota", "Tesla", "Volkswagen", "BMW"],
        correct: 1
    },
    {
        question: "What is inflation?",
        options: ["Increase in unemployment", "Decrease in prices", "Increase in prices over time", "Increase in wages"],
        correct: 2
    },
    {
        question: "Who is the CEO of Tesla?",
        options: ["Jeff Bezos", "Elon Musk", "Tim Cook", "Sundar Pichai"],
        correct: 1
    },
    {
        question: "What is a startup's 'unicorn' status?",
        options: ["Profitable for 5 years", "Valued over $1 billion", "Listed on stock exchange", "Has 1000+ employees"],
        correct: 1
    },
    {
        question: "Which country has the largest economy in the world by GDP?",
        options: ["China", "United States", "Japan", "Germany"],
        correct: 1
    },
    {
        question: "What is the purpose of a balance sheet?",
        options: ["Track daily sales", "Show assets, liabilities, and equity", "Calculate taxes", "Manage payroll"],
        correct: 1
    },
    {
        question: "What does B2B stand for?",
        options: ["Back to Business", "Business to Business", "Buy to Build", "Brand to Brand"],
        correct: 1
    },
    {
        question: "Which cryptocurrency was created first?",
        options: ["Ethereum", "Litecoin", "Bitcoin", "Ripple"],
        correct: 2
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

const CATEGORY = 'business';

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
        message = 'Perfect! You are a business genius!';
    } else if (percentage >= 80) {
        message = 'Great job! You know your business!';
    } else if (percentage >= 60) {
        message = 'Good effort! Keep learning about business!';
    } else if (percentage >= 40) {
        message = 'Not bad! Room for improvement.';
    } else {
        message = 'Keep practicing! Business knowledge takes time!';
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
    
    const colors = ['#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd', '#f59e0b', '#10b981', '#6366f1', '#ec4899'];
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

