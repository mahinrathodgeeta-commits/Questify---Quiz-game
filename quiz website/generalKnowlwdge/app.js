const questions = [
    {
        question: "A feature often used to identify whether a visitor to a web site is human or not.",
        options: ["Visitor Code", "CAPTCHA", "Human Code", "Bot Filter"],
        correct: 1
    },
    {
        question: "What is the capital city of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3
    },
    {
        question: "Who wrote the play 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        correct: 1
    },
    {
        question: "What is the chemical symbol for gold?",
        options: ["Ag", "Fe", "Au", "Pb"],
        correct: 2
    },
    {
        question: "Which country is home to the Great Barrier Reef?",
        options: ["New Zealand", "Australia", "South Africa", "Brazil"],
        correct: 1
    },
    {
        question: "How many continents are there on Earth?",
        options: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "What is the hardest natural substance on Earth?",
        options: ["Gold", "Iron", "Diamond", "Platinum"],
        correct: 2
    },
    {
        question: "In which year did the Titanic sink?",
        options: ["1910", "1912", "1914", "1916"],
        correct: 1
    },
    {
        question: "What is the smallest country in the world by area?",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        correct: 1
    },
    {
        question: "Which element has the atomic number 1?",
        options: ["Helium", "Oxygen", "Carbon", "Hydrogen"],
        correct: 3
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
        correct: 2
    },
    {
        question: "What is the longest river in the world?",
        options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
        correct: 1
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correct: 2
    },
    {
        question: "What is the capital of Japan?",
        options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
        correct: 2
    },
    {
        question: "How many bones are in the adult human body?",
        options: ["186", "206", "226", "246"],
        correct: 1
    },
    {
        question: "Which organ is responsible for pumping blood throughout the human body?",
        options: ["Liver", "Lungs", "Heart", "Kidneys"],
        correct: 2
    },
    {
        question: "What is the speed of light approximately?",
        options: ["300,000 km/s", "150,000 km/s", "1,000,000 km/s", "30,000 km/s"],
        correct: 0
    },
    {
        question: "Which country invented paper?",
        options: ["Egypt", "India", "China", "Greece"],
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

const CATEGORY = 'generalKnowledge';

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
        message = 'Perfect! You are a genius!';
    } else if (percentage >= 80) {
        message = 'Great job! You did excellently!';
    } else if (percentage >= 60) {
        message = 'Good effort! Keep learning!';
    } else if (percentage >= 40) {
        message = 'Not bad! Room for improvement.';
    } else {
        message = 'Keep practicing! You will get better!';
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
    
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#14b8a6'];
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

