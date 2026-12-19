// Dec 2026



// user quiz settings
const Mode = Object.freeze({
  VOWEL: "VOWEL",
  CONSONANTS: "CONSONANTS",
  WORD_BLOCKS: "WORD_BLOCKS"
});

const InputType = Object.freeze({
  TEXT: "TEXT",
  BUTTON: "BUTTON",
  SPEECH: "SPEECH"
});

let currentMode = Mode.VOWEL;
let currentInputType = InputType.BUTTON;


// buttons
const vowelButton = document.getElementById("vowel-button");
const consonantButton = document.getElementById("consonant-button");
const textButton = document.getElementById("text-button");
const buttonButton = document.getElementById("button-button");
const startButton = document.getElementById("start-button");

function handleVowelButton() {
  currentMode = Mode.VOWEL;
  //also change visual css to reflect button press
}

function handleConsonantButton() {
  currentMode = Mode.CONSONANTS;
}

function handleTextButton() {
  currentInputType = InputType.TEXT;
}

function handleButtonButton() {
  currentInputType = InputType.BUTTON
}

function startButton() {
  buttonButton.addEventListener('startClick')
}