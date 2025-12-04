// Clean number-guessing game script
let correctNumber;
let attempts;
let guesses = [];

function newGame() {
  correctNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  guesses = [];
  setMessage('');
  updateAttempts();
  updateHistory();
  const input = document.getElementById('guessInput');
  if (input) {
    input.value = '';
    input.disabled = false;
  }
  const btn = document.querySelector('button[onclick="checkGuess()"]');
  if (btn) btn.disabled = false;
}

function setMessage(text, color) {
  const msg = document.getElementById('message');
  if (!msg) return;
  msg.textContent = text || '';
  msg.style.color = color || 'inherit';
}

function updateAttempts() {
  const el = document.getElementById('attempts');
  if (!el) return;
  el.textContent = attempts ? 'Attempts: ' + attempts : '';
}

function updateHistory() {
  const h = document.getElementById('history');
  if (!h) return;
  h.textContent = guesses.length ? 'Guesses: ' + guesses.join(', ') : '';
}

function checkGuess() {
  const inputEl = document.getElementById('guessInput');
  if (!inputEl) return;
  const raw = inputEl.value.trim();
  const userGuess = Number(raw);

  if (raw === '' || Number.isNaN(userGuess)) {
    setMessage('Please enter a valid number between 1 and 100', 'orange');
    return;
  }

  if (userGuess < 1 || userGuess > 100) {
    setMessage('Number must be between 1 and 100', 'orange');
    return;
  }

  attempts++;
  guesses.push(userGuess);
  updateAttempts();
  updateHistory();

  if (userGuess < correctNumber) {
    setMessage(`You guessed ${userGuess} — Too low!`, 'crimson');
  } else if (userGuess > correctNumber) {
    setMessage(`You guessed ${userGuess} — Too high!`, 'crimson');
  } else {
    setMessage(`🎉 Correct! The number was ${correctNumber}. You got it in ${attempts} attempt${attempts>1?'s':''}.`, 'green');
    inputEl.disabled = true;
    const btn = document.querySelector('button[onclick="checkGuess()"]');
    if (btn) btn.disabled = true;
  }
}

// initialize on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', newGame);
} else {
  newGame();
}
