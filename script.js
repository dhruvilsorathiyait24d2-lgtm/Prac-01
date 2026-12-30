let secretNumber = Math.floor(Math.random() * 100) + 1;
let turnsLeft = 10;
let guesses = [];

const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const feedback = document.getElementById("feedback");
const turnsDisplay = document.getElementById("turns");
const prevGuessesDisplay = document.getElementById("prevGuesses");
