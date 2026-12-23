// Dec 2026




// input var
const status = { 
    B: 'B', 
    T: 'T'
};

// grab buttons from the menu page
const vowelButton = document.getElementById("vowel-button");
const consonantButton = document.getElementById("consonant-button");
const textButton = document.getElementById("text-button");
const buttonButton = document.getElementById("button-button");
const startButton = document.getElementById("start-button");

// button event listeners
vowelButton.addEventListener("click", handleVowelButton);
consonantButton.addEventListener("click", handleConsonantButton);
textButton.addEventListener("click", handleTextButton);
buttonButton.addEventListener("click", handleButtonButton);
startButton.addEventListener("click", handleStartButton);

// button functions
function handleVowelButton() {

  vowelButton.classList.toggle('clicked');
  console.log("mode: ", currentMode);
}

function handleConsonantButton() {

  consonantButton.classList.toggle('clicked');
  console.log("mode: ", currentMode);
}

function handleTextButton() {

  textButton.classList.toggle('clicked');
  console.log("mode: ", currentInputType);
}

function handleButtonButton() {

  buttonButton.classList.toggle('clicked');
  console.log("mode: ", currentInputType);
}

function handleStartButton() {
  
  startButton.classList.toggle('clicked');
  console.log("start button pressed with mode, input type: ", currentMode, currentInputType);
  window.location.href = "quiz.html";
}

// checking if user is allowed to start
function readyCheck() {
  if (vowelButton.classList.contains("clicked") && (consonantButton.classList.contains("clicked"))) {
//check if there is an input checked and a mode selected
  }
}