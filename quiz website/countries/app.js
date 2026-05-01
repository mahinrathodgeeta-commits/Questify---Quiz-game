const questions = [
    {
        question: "Which is the largest country in the world by area?",
        options: ["Canada", "China", "United States", "Russia"],
        correct: 3
    },
    {
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correct: 2
    },
    {
        question: "Which country has the largest population in the world?",
        options: ["India", "China", "United States", "Indonesia"],
        correct: 0
    },
    {
        question: "What is the smallest country in the world by area?",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        correct: 1
    },
    {
        question: "Which country is known as the Land of the Rising Sun?",
        options: ["China", "Thailand", "Japan", "South Korea"],
        correct: 2
    },
    {
        question: "What is the capital of Brazil?",
        options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
        correct: 2
    },
    {
        question: "Which African country was never colonized by European powers?",
        options: ["Nigeria", "Ethiopia", "Kenya", "Ghana"],
        correct: 1
    },
    {
        question: "Which country has the most official languages?",
        options: ["India", "South Africa", "Switzerland", "Canada"],
        correct: 1
    },
    {
        question: "What is the capital of Canada?",
        options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
        correct: 2
    },
    {
        question: "Which country is home to the Great Barrier Reef?",
        options: ["New Zealand", "Australia", "Fiji", "Papua New Guinea"],
        correct: 1
    },
    {
        question: "Which European country is shaped like a boot?",
        options: ["Spain", "Italy", "Greece", "Portugal"],
        correct: 1
    },
    {
        question: "What is the currency of Japan?",
        options: ["Yuan", "Won", "Yen", "Ringgit"],
        correct: 2
    },
    {
        question: "Which country has the longest coastline in the world?",
        options: ["Russia", "Australia", "Canada", "United States"],
        correct: 2
    },
    {
        question: "What is the capital of Egypt?",
        options: ["Alexandria", "Cairo", "Luxor", "Giza"],
        correct: 1
    },
    {
        question: "Which country is famous for the Eiffel Tower?",
        options: ["Italy", "Germany", "Spain", "France"],
        correct: 3
    },
    {
        question: "What is the official language of Brazil?",
        options: ["Spanish", "Portuguese", "French", "English"],
        correct: 1
    },
    {
        question: "Which country is both in Europe and Asia?",
        options: ["Russia", "Turkey", "Kazakhstan", "All of the above"],
        correct: 3
    },
    {
        question: "What is the capital of South Korea?",
        options: ["Busan", "Incheon", "Seoul", "Daegu"],
        correct: 2
    },
    {
        question: "Which country is known as the 'Land of a Thousand Lakes'?",
        options: ["Sweden", "Norway", "Finland", "Estonia"],
        correct: 2
    },
    {
        question: "What is the most widely spoken language in the world by number of native speakers?",
        options: ["English", "Spanish", "Hindi", "Mandarin Chinese"],
        correct: 3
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

const CATEGORY = 'countries';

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
