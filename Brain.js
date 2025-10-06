
// --- Sample question bank ---
const QUESTION_BANK = [
    { q: 'Which language runs in a web browser?', a: 'JavaScript', options: ['JavaScript', 'Python', 'C++', 'Java'] },
    { q: 'What does CSS stand for?', a: 'Cascading Style Sheets', options: ['Colorful Style Sheets', 'Computer Style Sheets', 'Cascading Style Sheets', 'Creative Style Syntax'] },
    { q: 'What does HTML stand for?', a: 'HyperText Markup Language', options: ['HyperText Markup Language', 'HighText Machine Language', 'Hyperloop Machine Language', 'HyperText Markdown Language'] },
    { q: 'Which company developed the React library?', a: 'Facebook', options: ['Google', 'Facebook', 'Microsoft', 'Twitter'] },
    { q: 'Which built-in method removes the last element from an array?', a: 'pop()', options: ['push()', 'pop()', 'shift()', 'unshift()'] },
    // ---------------- HTML ----------------
    { q: 'Which HTML attribute is used to define inline styles?', a: 'style', options: ['styles', 'class', 'style', 'font'] },
    { q: 'What is the correct HTML tag for inserting a line break?', a: '<br>', options: ['<break>', '<br>', '<lb>', '<line>'] },
    { q: 'Which tag is used to create a hyperlink in HTML?', a: '<a>', options: ['<a>', '<link>', '<href>', '<hyper>'] },
    { q: 'Which HTML element is used to display an image?', a: '<img>', options: ['<image>', '<img>', '<pic>', '<src>'] },
    { q: 'What is the correct HTML for the largest heading?', a: '<h1>', options: ['<h6>', '<h1>', '<heading>', '<head>'] },
    { q: 'Which HTML tag is used to display tabular data?', a: '<table>', options: ['<tab>', '<table>', '<tr>', '<td>'] },
    { q: 'Which HTML attribute specifies an alternate text for an image?', a: 'alt', options: ['alt', 'title', 'src', 'name'] },
    { q: 'Which doctype is correct for HTML5?', a: '<!DOCTYPE html>', options: ['<!DOCTYPE HTML5>', '<!DOCTYPE html>', '<!HTML>', '<doctype html5>'] },
    { q: 'Which HTML element is used for creating an ordered list?', a: '<ol>', options: ['<ul>', '<ol>', '<list>', '<order>'] },
    { q: 'Which HTML element is used for a checkbox?', a: '<input type="checkbox">', options: ['<check>', '<checkbox>', '<input type="checkbox">', '<cb>'] },
    // ---------------- CSS ----------------
    { q: 'Which property is used to change the background color in CSS?', a: 'background-color', options: ['bgcolor', 'background-color', 'color', 'background'] },
    { q: 'How do you select an element with id "demo" in CSS?', a: '#demo', options: ['.demo', '#demo', 'demo', '*demo'] },
    { q: 'Which CSS property controls the text size?', a: 'font-size', options: ['text-size', 'font-size', 'font-style', 'size'] },
    { q: 'Which CSS property is used to make text bold?', a: 'font-weight', options: ['font-style', 'font-weight', 'text-bold', 'font-bold'] },
    { q: 'Which property is used to change the text color in CSS?', a: 'color', options: ['font-color', 'color', 'text-color', 'fgcolor'] },
    { q: 'How do you select all elements with class "box"?', a: '.box', options: ['#box', '.box', 'box', '*box'] },
    { q: 'Which CSS property is used to change the font of text?', a: 'font-family', options: ['font-family', 'font-style', 'font-type', 'font-set'] },
    { q: 'Which property is used to set space between lines of text?', a: 'line-height', options: ['line-height', 'letter-spacing', 'word-spacing', 'text-indent'] },
    { q: 'Which CSS position value keeps an element fixed relative to the viewport?', a: 'fixed', options: ['absolute', 'relative', 'fixed', 'sticky'] },
    { q: 'Which property is used to round the corners of an element?', a: 'border-radius', options: ['border-radius', 'corner-radius', 'round-corner', 'shape-radius'] },
    // ---------------- Python ----------------
    { q: 'Which keyword is used to define a function in Python?', a: 'def', options: ['func', 'def', 'function', 'define'] },
    { q: 'What is the output of len("Hello") in Python?', a: '5', options: ['4', '5', '6', 'Error'] },
    { q: 'Which symbol is used for comments in Python?', a: '#', options: ['//', '#', '<!--', '/* */'] },
    { q: 'How do you create a list in Python?', a: '[ ]', options: ['{ }', '( )', '[ ]', '< >'] },
    { q: 'Which data type is used to store True/False values in Python?', a: 'bool', options: ['int', 'str', 'bool', 'logical'] },
    { q: 'Which function is used to get user input in Python 3?', a: 'input()', options: ['input()', 'get()', 'scan()', 'read()'] },
    { q: 'What is the correct file extension for Python files?', a: '.py', options: ['.py', '.pt', '.python', '.p'] },
    { q: 'Which Python keyword is used to define a class?', a: 'class', options: ['class', 'struct', 'object', 'define'] },
    { q: 'Which built-in function is used to find the maximum value?', a: 'max()', options: ['max()', 'maximum()', 'highest()', 'top()'] },
    { q: 'Which operator is used for exponentiation in Python?', a: '**', options: ['^', '**', '^^', 'exp'] },
    // ---------------- JavaScript ----------------
    { q: 'Which symbol is used for single-line comments in JavaScript?', a: '//', options: ['#', '//', '<!--', '--'] },
    { q: 'Which keyword is used to declare a variable in JavaScript (ES6)?', a: 'let', options: ['var', 'let', 'int', 'define'] },
    { q: 'What is the output of typeof null in JavaScript?', a: 'object', options: ['null', 'undefined', 'object', 'string'] },
    { q: 'Which method is used to convert JSON to a JavaScript object?', a: 'JSON.parse()', options: ['JSON.stringify()', 'JSON.parse()', 'JSON.object()', 'parse.JSON()'] },
    { q: 'Which company developed JavaScript?', a: 'Netscape', options: ['Google', 'Netscape', 'Microsoft', 'Sun'] },
    { q: 'Which keyword is used to define a constant variable in JavaScript?', a: 'const', options: ['constant', 'let', 'const', 'var'] },
    { q: 'What does DOM stand for?', a: 'Document Object Model', options: ['Document Object Model', 'Data Object Mode', 'Document Oriented Module', 'Dynamic Object Mapping'] },
    { q: 'Which function displays a message in an alert box?', a: 'alert()', options: ['msg()', 'alert()', 'print()', 'console.log()'] },
    { q: 'Which operator is used to compare both value and type?', a: '===', options: ['==', '=', '===', '!='] },
    { q: 'Which JavaScript method is used to write to the console?', a: 'console.log()', options: ['print()', 'write()', 'console.log()', 'alert()'] },
    // --------------------- C++ ------------------ 
    { q: 'Which symbol is used to start a single-line comment in C++?', a: '//', options: ['#', '//', '/*', '<!--'] },
    { q: 'Which function is the entry point of every C++ program?', a: 'main()', options: ['start()', 'main()', 'init()', 'program()'] },
    { q: 'Which operator is used to allocate memory dynamically in C++?', a: 'new', options: ['malloc', 'allocate', 'new', 'create'] },
    { q: 'Which header file is required for input/output operations in C++?', a: '<iostream>', options: ['<stdio.h>', '<iostream>', '<stdlib.h>', '<string>'] },
    { q: 'Which keyword is used to define a class in C++?', a: 'class', options: ['struct', 'class', 'object', 'define'] }
];

// --- DOM refs ---
const qIndexEl = document.getElementById('q-index');
const qTotalEl = document.getElementById('q-total');
const qText = document.getElementById('question');
const optionsEl = document.getElementById('options');
const btnNext = document.getElementById('btn-next');
const btnNew = document.getElementById('btn-new');
const btnRandomize = document.getElementById('btn-randomize');
const btnSkip = document.getElementById('btn-skip');
const btnShowAnswer = document.getElementById('btn-show-answer');
const scoreEl = document.getElementById('score');
const statCorrect = document.getElementById('stat-correct');
const statWrong = document.getElementById('stat-wrong');
const progressBar = document.getElementById('progress-bar');
const qTotalInput = document.getElementById('num-questions');
const useTimerCheckbox = document.getElementById('use-timer');
const timerEl = document.getElementById('timer');
const timerPill = document.getElementById('timer-pill');
const resultArea = document.getElementById('result-area');
const highscoreEl = document.getElementById('highscore');
const highMeta = document.getElementById('high-meta');
const btnResetScores = document.getElementById('btn-reset-scores');

// --- State ---
let questions = []; // shuffled round questions
let current = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let selectedOption = null;
let timer = null;
let perQuestionSeconds = 10;

// --- Utilities ---
function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function pickRandomQuestions(n) {
    const bank = QUESTION_BANK.slice();
    const pool = shuffle(bank);
    return pool.slice(0, Math.min(n, pool.length)).map(q => ({ ...q, options: shuffle(q.options) }));
}

function saveHighscore(val) {
    const prev = parseInt(localStorage.getItem('rq_highscore') || '0', 10);
    if (val > prev) {
        localStorage.setItem('rq_highscore', String(val));
        localStorage.setItem('rq_highmeta', new Date().toISOString());
    }
    renderHighscore();
}

function renderHighscore() {
    const val = parseInt(localStorage.getItem('rq_highscore') || '0', 10);
    highscoreEl.textContent = val;
    const meta = localStorage.getItem('rq_highmeta');
    highMeta.textContent = meta ? new Date(meta).toLocaleString() : '—';
}

function resetRound() {
    if (timer) { clearInterval(timer); timer = null }
    current = 0; score = 0; correctCount = 0; wrongCount = 0; selectedOption = null;
    scoreEl.textContent = score; statCorrect.textContent = 0; statWrong.textContent = 0; resultArea.style.display = 'none';
    progressBar.style.width = '0%';
}

function startRound() {
    resetRound();
    const n = parseInt(qTotalInput.value, 10) || 10;
    questions = pickRandomQuestions(n);
    qTotalEl.textContent = questions.length;
    renderQuestion();
}

function renderQuestion() {
    btnNext.disabled = true;
    selectedOption = null;
    if (current >= questions.length) {
        finishRound();
        return;
    }
    const q = questions[current];
    qIndexEl.textContent = current + 1;
    qText.innerHTML = sanitize(q.q);
    optionsEl.innerHTML = '';
    q.options.forEach((opt, i) => {
        const div = document.createElement('div');
        div.className = 'opt';
        div.tabIndex = 0;
        div.innerHTML = `<strong>${i + 1}.</strong> ${sanitize(opt)}`;
        div.addEventListener('click', () => selectOption(opt, div));
        div.addEventListener('keydown', (e) => { if (e.key === 'Enter') selectOption(opt, div); });
        optionsEl.appendChild(div);
    });

    updateProgress();
    if (useTimerCheckbox.checked) { startTimer(perQuestionSeconds); } else { timerEl.textContent = '--:--'; }
}

function selectOption(optText, el) {
    if (selectedOption) return; // already answered
    selectedOption = optText;
    const q = questions[current];
    const correct = q.a === optText;
    if (correct) {
        el.classList.add('correct'); score += 10; correctCount++;
    } else {
        el.classList.add('wrong'); wrongCount++;
        // highlight correct option
        Array.from(optionsEl.children).forEach(node => {
            if (node.textContent.replace(/^\d+\.\s*/, '').trim() === q.a) {
                node.classList.add('correct');
            }
        });
    }
    scoreEl.textContent = score;
    statCorrect.textContent = correctCount;
    statWrong.textContent = wrongCount;
    btnNext.disabled = false;
    if (timer) { clearInterval(timer); timer = null }
}

function showAnswer() {
    if (current >= questions.length) return;
    const q = questions[current];
    Array.from(optionsEl.children).forEach(node => {
        if (node.textContent.replace(/^\d+\.\s*/, '').trim() === q.a) node.classList.add('correct');
    });
    btnNext.disabled = false;
    if (timer) { clearInterval(timer); timer = null }
}

function nextQuestion() {
    current++;
    renderQuestion();
}

function finishRound() {
    resultArea.style.display = 'block';
    resultArea.innerHTML = `\n        <div style="padding:14px;background:rgba(255,255,255,0.02);border-radius:10px">\n          <h2>Your score: ${score}</h2>\n          <div class=\"small\">Correct: ${correctCount} — Wrong: ${wrongCount} — Questions: ${questions.length}</div>\n          <div style=\"margin-top:12px\">\n            <button id=\"btn-restart\" class=\"primary\">Play Again</button>\n          </div>\n        </div>\n      `;
    document.getElementById('btn-restart').addEventListener('click', startRound);
    saveHighscore(score);
}

function updateProgress() {
    const pct = Math.round((current / Math.max(1, questions.length)) * 100);
    progressBar.style.width = pct + '%';
}

function sanitize(s) {
    const el = document.createElement('div'); el.textContent = s; return el.innerHTML;
}

// --- Timer ---
function startTimer(seconds) {
    let left = seconds;
    timerEl.textContent = formatTime(left);
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
        left -= 1;
        timerEl.textContent = formatTime(left);
        if (left <= 0) {
            clearInterval(timer); timer = null;
            // mark as wrong and move on
            wrongCount++;
            statWrong.textContent = wrongCount;
            btnNext.disabled = false;
            // highlight correct
            const q = questions[current];
            Array.from(optionsEl.children).forEach(node => {
                if (node.textContent.replace(/^\d+\.\s*/, '').trim() === q.a) node.classList.add('correct');
            });
        }
    }, 1000);
}
function formatTime(s) {
    if (s < 0) s = 0; const mm = Math.floor(s / 60); const ss = s % 60; return String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
}

// --- Events ---
btnNew.addEventListener('click', startRound);
btnRandomize.addEventListener('click', () => { QUESTION_BANK.sort(() => Math.random() - 0.5); alert('Question bank randomized. Start a new round to use the new order.'); });
btnNext.addEventListener('click', nextQuestion);
btnSkip.addEventListener('click', () => { wrongCount++; statWrong.textContent = wrongCount; current++; renderQuestion(); });
btnShowAnswer.addEventListener('click', showAnswer);
btnResetScores.addEventListener('click', () => { localStorage.removeItem('rq_highscore'); localStorage.removeItem('rq_highmeta'); renderHighscore(); alert('Local highscore cleared'); });

// keyboard shortcuts 1-4 for options
window.addEventListener('keydown', (e) => {
    if (!questions.length || current >= questions.length) return;
    if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        const node = optionsEl.children[idx];
        if (node) node.click();
    }
    if (e.key === 'ArrowRight') {
        if (!btnNext.disabled) nextQuestion();
    }
});

// initial render
qTotalEl.textContent = QUESTION_BANK.length; renderHighscore();