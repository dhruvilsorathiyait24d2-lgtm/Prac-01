let secretNumber = Math.floor(Math.random() * 100) + 1;
let turnsLeft = 10;
let guesses = [];

const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const feedback = document.getElementById("feedback");
const turnsDisplay = document.getElementById("turns");
const prevGuessesDisplay = document.getElementById("prevGuesses");

submitBtn.addEventListener("click", function () {
  const userGuess = Number(guessInput.value);

  if (!userGuess || userGuess < 1 || userGuess > 100) {
    feedback.textContent = "Please enter a valid number between 1 and 100.";
    return;
  }

  turnsLeft--;
  guesses.push(userGuess);
  turnsDisplay.textContent = turnsLeft;
  prevGuessesDisplay.textContent = guesses.join(", ");

  if (userGuess === secretNumber) {
    feedback.textContent = "Congratulations! You guessed the right number!";
    endGame();
  } else if (turnsLeft === 0) {
    feedback.textContent = `GAME OVER! The secret number was ${secretNumber}.`;
    endGame();
  } else if (userGuess < secretNumber) {
    feedback.textContent = "Too Low! Try again.";
  } else {
    feedback.textContent = "Too High! Try again.";
  }

  guessInput.value = "";
  guessInput.focus();
});

function endGame() {
  guessInput.disabled = true;
  submitBtn.disabled = true;
  resetBtn.style.display = "inline-block";
}

resetBtn.addEventListener("click", function () {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  turnsLeft = 10;
  guesses = [];

  turnsDisplay.textContent = turnsLeft;
  prevGuessesDisplay.textContent = "None";
  feedback.textContent = "";
  guessInput.value = "";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  resetBtn.style.display = "none";
});
