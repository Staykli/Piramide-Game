let votes = { support: 0, against: 0 };
let hasVoted = false;
let timeLeft = 10;
let timerInterval;
let timerTimeout;
let userName = "";
const correctPassword = "123"; // Пароль

const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("login-btn");
const gameSection = document.querySelector(".game-section");
const loginSection = document.querySelector(".login-section");

const supportButton = document.querySelector(".support-btn");
const againstButton = document.querySelector(".against-btn");
const timerElement = document.getElementById("timer");
const resultElement = document.getElementById("result");
const voteButtons = document.getElementById("vote-buttons");

const userNameDisplay = document.getElementById("user-name");
const supportCountDisplay = document.getElementById("support-count");
const againstCountDisplay = document.getElementById("against-count");

loginButton.addEventListener("click", login);
supportButton.addEventListener("click", () => vote("support"));
againstButton.addEventListener("click", () => vote("against"));

function login() {
  if (passwordInput.value === correctPassword) {
    userName = prompt("Введіть ваше ім'я:");
    userNameDisplay.textContent = userName;
    loginSection.style.display = "none";
    gameSection.style.display = "block";
  } else {
    alert("Невірний пароль! Спробуйте ще раз.");
  }
}

function vote(type) {
  if (!hasVoted) {
    votes[type] += 1;
    hasVoted = true;
    voteButtons.style.display = "none"; // Приховати кнопки після голосування
    startTimer();
    updateVoteDisplay();
  }
}

function updateVoteDisplay() {
  supportCountDisplay.textContent = votes.support;
  againstCountDisplay.textContent = votes.against;
}

function startTimer() {
  // Обновлення таймера
  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      timerElement.textContent = `Очікуйте на результати... ${timeLeft} сек.`;
    }
  }, 1000);

  // Показ результатів після завершення таймера
  timerTimeout = setTimeout(() => {
    showResults();
    clearInterval(timerInterval);
  }, 10000);
}

function showResults() {
  // Показ результатів тільки після завершення таймера
  resultElement.innerHTML = `
    <h2>Результати голосування</h2>
    <p>✅ Підтримали: ${votes.support}</p>
    <p>❌ Відхилили: ${votes.against}</p>
  `;
  // Показати результат
  //gameSection.style.display = "none"; // Приховуємо весь екран гри
  resultElement.style.display = "block"; // Показуємо тільки результати
}
