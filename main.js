/* ============================
   MATHMENTOR — main.js
   Handles: navbar, mobile menu, accordion lessons, quiz engine, contact form
   ============================ */

// ────────────────────────────────────────
// NAVBAR: scroll shadow + mobile menu
// ────────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

if (hamburger) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    hamburger.innerHTML = mobileMenu.classList.contains('open') ? '✕' : '&#9776;';
  });
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.innerHTML = '&#9776;';
  });
});

// ────────────────────────────────────────
// LESSON ACCORDION (topics.html)
// ────────────────────────────────────────
function toggleLesson(id) {
  const body = document.getElementById(id);
  const num = id.replace('lesson', '');
  const icon = document.getElementById('toggle' + num);
  if (!body) return;

  const isOpen = body.classList.contains('open');
  // Close all
  document.querySelectorAll('.lesson-body').forEach(b => b.classList.remove('open'));
  document.querySelectorAll('.toggle-icon').forEach(i => i.classList.remove('open'));
  // Open this one if it was closed
  if (!isOpen) {
    body.classList.add('open');
    if (icon) icon.classList.add('open');
  }
}

// Auto-open lesson if URL has a hash
window.addEventListener('DOMContentLoaded', () => {
  const hash = window.location.hash.replace('#', '');
  const lessonMap = {
    numbers: 'lesson1',
    integers: 'lesson2',
    fractions: 'lesson3',
    exponents: 'lesson4',
    algebra: 'lesson5',
    geometry: 'lesson6',
  };
  if (hash && lessonMap[hash]) {
    setTimeout(() => {
      toggleLesson(lessonMap[hash]);
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  }
});

// ────────────────────────────────────────
// QUIZ ENGINE (practice.html)
// ────────────────────────────────────────
const quizData = {
  numbers: {
    title: '🔢 Whole Numbers Quiz',
    questions: [
      {
        q: 'Which of these is NOT a prime number?',
        options: ['7', '11', '9', '13'],
        answer: 2,
        explanation: '9 = 3 × 3, so it has more than two factors and is not prime.'
      },
      {
        q: 'What is the HCF (Highest Common Factor) of 24 and 36?',
        options: ['6', '12', '18', '72'],
        answer: 1,
        explanation: '24 = 2³ × 3 and 36 = 2² × 3². HCF = 2² × 3 = 12.'
      },
      {
        q: 'What is the LCM (Lowest Common Multiple) of 4 and 6?',
        options: ['8', '16', '12', '24'],
        answer: 2,
        explanation: 'LCM of 4 and 6 = 12 (the smallest number both 4 and 6 divide into).'
      },
      {
        q: 'Which set of numbers is closed under subtraction?',
        options: ['Natural numbers', 'Whole numbers', 'Integers', 'Prime numbers'],
        answer: 2,
        explanation: 'Integers include negatives, so any subtraction result is still an integer.'
      },
      {
        q: 'Express 60 as a product of its prime factors.',
        options: ['2 × 3 × 5', '2² × 3 × 5', '2 × 30', '4 × 15'],
        answer: 1,
        explanation: '60 = 2 × 2 × 3 × 5 = 2² × 3 × 5'
      },
    ]
  },
  integers: {
    title: '± Integers Quiz',
    questions: [
      {
        q: 'Calculate: −8 + 3',
        options: ['−11', '11', '−5', '5'],
        answer: 2,
        explanation: 'Start at −8 and move 3 places to the right: −8 + 3 = −5.'
      },
      {
        q: 'What is (−4) × (−5)?',
        options: ['−20', '20', '−9', '9'],
        answer: 1,
        explanation: 'Negative × Negative = Positive. (−4) × (−5) = 20.'
      },
      {
        q: 'Calculate: −12 ÷ 4',
        options: ['3', '−3', '48', '−48'],
        answer: 1,
        explanation: 'Negative ÷ Positive = Negative. −12 ÷ 4 = −3.'
      },
      {
        q: 'Simplify: 5 − (−3)',
        options: ['2', '−2', '8', '−8'],
        answer: 2,
        explanation: 'Subtracting a negative is the same as adding: 5 − (−3) = 5 + 3 = 8.'
      },
      {
        q: 'Which number has the greatest value? −1, −15, 0, −100',
        options: ['−1', '−15', '0', '−100'],
        answer: 2,
        explanation: '0 is greater than any negative number. On a number line, 0 is to the right of all the negative values listed.'
      },
    ]
  },
  fractions: {
    title: '½ Fractions & Decimals Quiz',
    questions: [
      {
        q: 'What is ½ + ¾?',
        options: ['2/6', '4/6', '5/4', '1¼'],
        answer: 3,
        explanation: 'Common denominator is 4: 2/4 + 3/4 = 5/4 = 1¼.'
      },
      {
        q: 'Convert ⅗ to a decimal.',
        options: ['0.35', '0.5', '0.6', '0.53'],
        answer: 2,
        explanation: '3 ÷ 5 = 0.6'
      },
      {
        q: 'What is ²⁄₃ of 90?',
        options: ['30', '45', '60', '135'],
        answer: 2,
        explanation: '²⁄₃ × 90 = (2 × 90) ÷ 3 = 180 ÷ 3 = 60.'
      },
      {
        q: 'Which fraction is equivalent to 0.75?',
        options: ['3/5', '7/10', '3/4', '7/9'],
        answer: 2,
        explanation: '0.75 = 75/100 = ¾ (simplify by dividing by 25).'
      },
      {
        q: 'Calculate: ²⁄₅ × ¹⁰⁄₃',
        options: ['4/3', '12/50', '20/15', '2/15'],
        answer: 0,
        explanation: '(2 × 10) ÷ (5 × 3) = 20/15 = 4/3.'
      },
    ]
  },
  exponents: {
    title: 'x² Exponents Quiz',
    questions: [
      {
        q: 'Simplify: 2³ × 2⁴',
        options: ['2⁷', '2¹²', '4⁷', '2⁸'],
        answer: 0,
        explanation: 'When multiplying same bases, add exponents: 2³ × 2⁴ = 2⁷.'
      },
      {
        q: 'What is 5⁰?',
        options: ['0', '5', '1', '25'],
        answer: 2,
        explanation: 'Any non-zero number to the power of 0 equals 1.'
      },
      {
        q: 'Simplify: (3²)³',
        options: ['3⁵', '3⁶', '9³', '3⁸'],
        answer: 1,
        explanation: 'When raising a power to a power, multiply exponents: (3²)³ = 3⁶.'
      },
      {
        q: 'What is 2⁻³?',
        options: ['−8', '8', '1/8', '−1/8'],
        answer: 2,
        explanation: 'A negative exponent means reciprocal: 2⁻³ = 1/2³ = 1/8.'
      },
      {
        q: 'Simplify: 3⁵ ÷ 3²',
        options: ['3³', '1³', '3⁷', '9³'],
        answer: 0,
        explanation: 'When dividing same bases, subtract exponents: 3⁵ ÷ 3² = 3³ = 27.'
      },
    ]
  },
  algebra: {
    title: '𝑥 Algebra Quiz',
    questions: [
      {
        q: 'Solve for x: 2x + 6 = 14',
        options: ['x = 4', 'x = 10', 'x = 3', 'x = 8'],
        answer: 0,
        explanation: '2x = 14 − 6 = 8, so x = 4.'
      },
      {
        q: 'Simplify: 5x + 3y − 2x + y',
        options: ['3x + 4y', '7x + 2y', '3x + 2y', '7x + 4y'],
        answer: 0,
        explanation: 'Collect like terms: (5x − 2x) + (3y + y) = 3x + 4y.'
      },
      {
        q: 'If x = 3, what is 4x² − 5?',
        options: ['7', '31', '103', '31'],
        answer: 1,
        explanation: '4(3²) − 5 = 4(9) − 5 = 36 − 5 = 31.'
      },
      {
        q: 'Solve: 3(x − 2) = 9',
        options: ['x = 1', 'x = 5', 'x = 7', 'x = 3'],
        answer: 1,
        explanation: '3x − 6 = 9 → 3x = 15 → x = 5.'
      },
      {
        q: 'Which expression is the same as (a + b)²?',
        options: ['a² + b²', 'a² + 2ab + b²', 'a² − 2ab + b²', '2a + 2b'],
        answer: 1,
        explanation: '(a + b)² = a² + ab + ab + b² = a² + 2ab + b².'
      },
    ]
  },
  geometry: {
    title: '△ Geometry Quiz',
    questions: [
      {
        q: 'A right-angled triangle has legs of 6 cm and 8 cm. What is the hypotenuse?',
        options: ['10 cm', '14 cm', '12 cm', '7 cm'],
        answer: 0,
        explanation: 'c² = 6² + 8² = 36 + 64 = 100, so c = 10 cm.'
      },
      {
        q: 'Two angles of a triangle are 45° and 75°. What is the third angle?',
        options: ['80°', '60°', '70°', '65°'],
        answer: 1,
        explanation: 'Angles of a triangle sum to 180°: 180 − 45 − 75 = 60°.'
      },
      {
        q: 'What do alternate angles (formed by parallel lines and a transversal) equal?',
        options: ['180°', 'They are supplementary', 'Each other', '90°'],
        answer: 2,
        explanation: 'Alternate angles are equal when lines are parallel.'
      },
      {
        q: 'What is the sum of interior angles of a quadrilateral?',
        options: ['180°', '270°', '360°', '540°'],
        answer: 2,
        explanation: 'Any quadrilateral\'s interior angles sum to 360°.'
      },
      {
        q: 'Point A is at (2, 3) and point B is at (5, 7). What is the length of AB?',
        options: ['5', '7', '25', '√7'],
        answer: 0,
        explanation: 'd = √((5−2)² + (7−3)²) = √(9 + 16) = √25 = 5.'
      },
    ]
  },
};

let currentQuiz = 'numbers';
let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuiz(topic) {
  currentQuiz = topic;
  currentQuestion = 0;
  score = 0;
  answered = false;

  // Update active button
  document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');

  // Reset UI
  document.getElementById('scoreScreen').style.display = 'none';
  document.getElementById('questionBox').style.display = 'block';
  document.getElementById('quizTitle').textContent = quizData[topic].title;
  document.getElementById('totalQ').textContent = quizData[topic].questions.length;

  showQuestion();
}

function showQuestion() {
  const quiz = quizData[currentQuiz];
  const q = quiz.questions[currentQuestion];
  answered = false;

  document.getElementById('currentQ').textContent = currentQuestion + 1;
  document.getElementById('questionText').textContent = q.q;

  // Progress bar
  const pct = (currentQuestion / quiz.questions.length) * 100;
  document.getElementById('progressFill').style.width = pct + '%';

  // Options
  const container = document.getElementById('optionsContainer');
  container.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i);
    container.appendChild(btn);
  });

  // Hide feedback + next
  const fb = document.getElementById('feedback');
  fb.className = 'feedback';
  fb.textContent = '';
  document.getElementById('nextBtn').style.display = 'none';
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;

  const quiz = quizData[currentQuiz];
  const q = quiz.questions[currentQuestion];
  const buttons = document.querySelectorAll('.option-btn');
  const fb = document.getElementById('feedback');

  buttons.forEach(b => b.disabled = true);

  if (index === q.answer) {
    score++;
    buttons[index].classList.add('correct');
    fb.textContent = '✓ Correct! ' + q.explanation;
    fb.className = 'feedback correct-fb show';
  } else {
    buttons[index].classList.add('wrong');
    buttons[q.answer].classList.add('correct');
    fb.textContent = '✗ Not quite. ' + q.explanation;
    fb.className = 'feedback wrong-fb show';
  }

  const isLast = currentQuestion === quiz.questions.length - 1;
  const nextBtn = document.getElementById('nextBtn');
  nextBtn.textContent = isLast ? 'See Results →' : 'Next Question →';
  nextBtn.style.display = 'inline-block';
}

function nextQuestion() {
  const quiz = quizData[currentQuiz];
  if (currentQuestion < quiz.questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showScore();
  }
}

function showScore() {
  const quiz = quizData[currentQuiz];
  const total = quiz.questions.length;
  const pct = Math.round((score / total) * 100);

  document.getElementById('questionBox').style.display = 'none';
  const screen = document.getElementById('scoreScreen');
  screen.style.display = 'block';
  document.getElementById('progressFill').style.width = '100%';

  document.getElementById('scoreCircle').textContent = score + '/' + total;

  let heading, message;
  if (pct >= 80) {
    heading = 'Excellent Work! 🎉';
    message = `You scored ${score} out of ${total} (${pct}%). Outstanding — you really know this topic!`;
  } else if (pct >= 60) {
    heading = 'Good Effort! 👍';
    message = `You scored ${score} out of ${total} (${pct}%). Solid work — review the questions you missed and try again.`;
  } else {
    heading = 'Keep Practising! 📚';
    message = `You scored ${score} out of ${total} (${pct}%). Don't worry — revisit the lesson and book a tutor session if you need extra help.`;
  }

  document.getElementById('scoreHeading').textContent = heading;
  document.getElementById('scoreMessage').textContent = message;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;
  document.getElementById('scoreScreen').style.display = 'none';
  document.getElementById('questionBox').style.display = 'block';
  showQuestion();
}

// Auto-init quiz on practice page
if (document.getElementById('quizArea')) {
  showQuestion();
}

// ────────────────────────────────────────
// CONTACT FORM
// ────────────────────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  // Simulate sending — in production, replace with a real form handler (e.g. Formspree)
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}

function resetForm() {
  document.getElementById('contactForm').reset();
  document.getElementById('contactForm').style.display = 'flex';
  document.getElementById('formSuccess').style.display = 'none';
}

// ────────────────────────────────────────
// SCROLL REVEAL ANIMATION
// ────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.topic-card, .step, .testimonial, .info-card, .lesson-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
