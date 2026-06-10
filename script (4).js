// SQLForge - Interactive SQL Learning Platform

let currentCardIndex = 0;
let currentSection = 'home';

const sqlFlashcards = [
    {
        q: "What is SQL?",
        a: "Structured Query Language - used to manage and manipulate relational databases.",
        example: "SELECT * FROM users;"
    },
    {
        q: "What does SELECT do?",
        a: "Retrieves data from one or more tables.",
        example: "SELECT name, age FROM employees;"
    },
    {
        q: "Explain the WHERE clause",
        a: "Filters records based on a specified condition.",
        example: "SELECT * FROM products WHERE price > 100;"
    },
    {
        q: "What is a JOIN?",
        a: "Combines rows from two or more tables based on a related column.",
        example: "SELECT * FROM orders JOIN customers ON orders.customer_id = customers.id;"
    },
    {
        q: "What does GROUP BY do?",
        a: "Groups rows that have the same values into summary rows.",
        example: "SELECT department, COUNT(*) FROM employees GROUP BY department;"
    },
    {
        q: "Difference between INNER JOIN and LEFT JOIN",
        a: "INNER JOIN returns only matching rows. LEFT JOIN returns all rows from left table + matches.",
        example: ""
    },
    {
        q: "What is a Primary Key?",
        a: "Unique identifier for each record in a table. Cannot be NULL.",
        example: "id INT PRIMARY KEY"
    },
    {
        q: "What is an INDEX?",
        a: "Database object that improves the speed of data retrieval.",
        example: "CREATE INDEX idx_name ON employees(name);"
    }
];

let currentCards = sqlFlashcards;

// Navigation
function navigateTo(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(section).classList.add('active');
    currentSection = section;
    
    if (section === 'flashcards') {
        currentCardIndex = 0;
        loadCurrentCard();
    }
    if (section === 'animations') {
        initCanvas();
    }
    if (section === 'quiz') {
        loadQuiz();
    }
    if (section === 'lessons') {
        loadLessons();
    }
}

// Load Lessons
function loadLessons() {
    const lessonsList = document.getElementById('lessons-list');
    lessonsList.innerHTML = `
        <div class="lesson-card" onclick="alert('Lesson 1: Basics - Learn SELECT, FROM, WHERE')">
            <h3>1. SQL Basics</h3>
            <p>SELECT, INSERT, UPDATE, DELETE statements</p>
        </div>
        <div class="lesson-card" onclick="alert('Lesson 2: Filtering & Sorting')">
            <h3>2. Filtering & Sorting</h3>
            <p>WHERE, ORDER BY, LIMIT</p>
        </div>
        <div class="lesson-card" onclick="alert('Lesson 3: Joins & Relationships')">
            <h3>3. Joins & Relationships</h3>
            <p>INNER, LEFT, RIGHT JOIN</p>
        </div>
        <div class="lesson-card" onclick="alert('Lesson 4: Aggregations')">
            <h3>4. Aggregations</h3>
            <p>GROUP BY, HAVING, COUNT, SUM, AVG</p>
        </div>
        <div class="lesson-card" onclick="alert('Lesson 5: Advanced Topics')">
            <h3>5. Advanced SQL</h3>
            <p>Subqueries, CTEs, Window Functions</p>
        </div>
    `;
}

// Flashcards
function loadCurrentCard() {
    const card = currentCards[currentCardIndex];
    document.getElementById('question').textContent = card.q;
    document.getElementById('answer').textContent = card.a;
    const exEl = document.getElementById('example-code');
    if (exEl) exEl.textContent = card.example || 'Example query coming soon...';
    document.getElementById('flashcard').classList.remove('flipped');
}

function flipCard() {
    document.getElementById('flashcard').classList.toggle('flipped');
}

function nextCard() {
    currentCardIndex = (currentCardIndex + 1) % currentCards.length;
    loadCurrentCard();
}

function prevCard() {
    currentCardIndex = (currentCardIndex - 1 + currentCards.length) % currentCards.length;
    loadCurrentCard();
}

function markKnown() {
    alert("Great! Marked as known. Progress saved in localStorage (demo).");
    nextCard();
}

// Canvas Visualizations
let canvas, ctx, animationFrame;
let currentVis = 0;

function initCanvas() {
    canvas = document.getElementById('animCanvas');
    ctx = canvas.getContext('2d');
    resetVisualization();
}

function showVisualization(type) {
    currentVis = type;
    resetVisualization();
}

function startVisualization() {
    if (currentVis === 0) animateSelectJoin();
    else if (currentVis === 1) animateGroupBy();
    else if (currentVis === 2) animateInsert();
}

function resetVisualization() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 24px Arial';
    ctx.fillText('SQL Visualization Area', 280, 80);
    ctx.font = '18px Arial';
    ctx.fillText('Click a button above and Run Animation', 220, 120);
}

// Simple JOIN visualization
function animateSelectJoin() {
    let step = 0;
    const tables = ['Employees', 'Departments'];
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Table 1
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(80, 150, 220, 180);
        ctx.fillStyle = '#fff';
        ctx.fillText('Employees Table', 120, 180);
        
        // Table 2
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(500, 150, 220, 180);
        ctx.fillStyle = '#fff';
        ctx.fillText('Departments Table', 530, 180);
        
        if (step > 0) {
            ctx.strokeStyle = '#facc15';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(300, 240);
            ctx.lineTo(500, 240);
            ctx.stroke();
            ctx.fillText('JOIN on dept_id', 340, 220);
        }
        
        step++;
        if (step < 8) {
            animationFrame = setTimeout(draw, 500);
        } else {
            ctx.fillStyle = '#86efac';
            ctx.fillText('✅ Query Result Table Generated!', 250, 380);
        }
    }
    draw();
}

function animateGroupBy() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.fillText('GROUP BY Animation', 300, 100);
    ctx.fillText('Departments grouped with COUNT/SUM', 250, 150);
    // Could be enhanced with bars
    let progress = 0;
    const interval = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillText('GROUP BY in progress...', 280, 180);
        ctx.fillRect(150, 250, progress * 5, 40);
        progress += 10;
        if (progress > 100) {
            clearInterval(interval);
            ctx.fillText('Aggregated Results Ready!', 260, 320);
        }
    }, 80);
}

function animateInsert() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#67e8f9';
    ctx.fillRect(200, 180, 400, 120);
    ctx.fillStyle = '#0f172a';
    ctx.fillText('New Row INSERTED into Table', 280, 250);
}

// Quiz
let currentQuizIndex = 0;
const sqlQuizzes = [
    {
        q: "Which SQL statement is used to retrieve data?",
        options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
        answer: 2
    },
    {
        q: "What does the JOIN clause do?",
        options: ["Deletes records", "Combines tables", "Creates a new table", "Updates values"],
        answer: 1
    },
    {
        q: "The PRIMARY KEY constraint ensures:",
        options: ["Values can be duplicated", "Unique identification of records", "Optional fields", "Slow queries"],
        answer: 1
    }
];

function loadQuiz() {
    currentQuizIndex = 0;
    showQuizQuestion();
}

function showQuizQuestion() {
    const q = sqlQuizzes[currentQuizIndex];
    document.getElementById('quiz-question').innerHTML = `<h3>${q.q}</h3>`;
    
    const optionsDiv = document.getElementById('quiz-options');
    optionsDiv.innerHTML = '';
    
    q.options.forEach((opt, i) => {
        const div = document.createElement('div');
        div.className = 'quiz-option';
        div.textContent = opt;
        div.onclick = () => selectQuizOption(i);
        optionsDiv.appendChild(div);
    });
    
    document.getElementById('quiz-feedback').innerHTML = '';
}

let selectedQuizAnswer = null;

function selectQuizOption(index) {
    selectedQuizAnswer = index;
    document.querySelectorAll('.quiz-option').forEach((el, i) => {
        el.style.borderColor = (i === index) ? '#22c55e' : 'transparent';
    });
}

function submitAnswer() {
    if (selectedQuizAnswer === null) {
        alert("Please select an option!");
        return;
    }
    
    const q = sqlQuizzes[currentQuizIndex];
    const feedbackEl = document.getElementById('quiz-feedback');
    
    if (selectedQuizAnswer === q.answer) {
        feedbackEl.innerHTML = '<span style="color:#22c55e">✅ Excellent! Correct answer.</span>';
    } else {
        feedbackEl.innerHTML = `<span style="color:#ef4444">❌ Wrong. The correct answer is: ${q.options[q.answer]}</span>`;
    }
    
    setTimeout(() => {
        currentQuizIndex = (currentQuizIndex + 1) % sqlQuizzes.length;
        selectedQuizAnswer = null;
        showQuizQuestion();
    }, 2500);
}

// SQL Playground (Simulated responses)
function runSQL() {
    const query = document.getElementById('sqlEditor').value.trim().toUpperCase();
    const output = document.getElementById('sqlOutput');
    
    output.innerHTML = '<strong>Query executed successfully!</strong><br><br>';
    
    if (query.includes('SELECT')) {
        output.innerHTML += `| id | name     | salary  |<br>
|---------------------|<br>
| 1  | Alice    | 75000   |<br>
| 2  | Bob      | 62000   |<br>`;
    } else if (query.includes('INSERT')) {
        output.innerHTML += '1 row inserted successfully.';
    } else if (query.includes('UPDATE')) {
        output.innerHTML += '2 rows updated.';
    } else {
        output.innerHTML += 'Query simulated. Try more complex queries!';
    }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (currentSection === 'flashcards') {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            flipCard();
        }
        if (e.key === 'ArrowRight') nextCard();
        if (e.key === 'ArrowLeft') prevCard();
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    navigateTo('home');
});