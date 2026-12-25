// Dec 2026




// variables
const inputType = Object.freeze({ 
    B: 'B', 
    T: 'T'
});
let selectedInputType = null;
let vowelsChosen, consonantsChosen = false;
let readyState = false;


// grab buttons from the menu page
const vowelButton = document.getElementById("vowel-button");
const consonantButton = document.getElementById("consonant-button");
const textButton = document.getElementById("text-button");
const buttonButton = document.getElementById("button-button");
const startButton = document.getElementById("start-button");
startButton.disabled = !readyState;

// button event listeners
vowelButton.addEventListener("click", handleVowelButton);
consonantButton.addEventListener("click", handleConsonantButton);
textButton.addEventListener("click", handleTextButton);
buttonButton.addEventListener("click", handleButtonButton);
startButton.addEventListener("click", handleStartButton);

// button functions
function handleVowelButton() {
  if (vowelsChosen && consonantsChosen === false) return;
  vowelsChosen = !vowelsChosen;
  vowelButton.classList.toggle('clicked');
  readyCheck();
}

function handleConsonantButton() {
  if (vowelsChosen === false && consonantsChosen) return;
  consonantsChosen = !consonantsChosen;
  consonantButton.classList.toggle('clicked');
  readyCheck();
}

function handleTextButton() {
  if (selectedInputType === inputType.T) return;
  if (selectedInputType === inputType.B) buttonButton.classList.toggle('clicked');

  selectedInputType = inputType.T;
  textButton.classList.toggle('clicked');
  readyCheck();
}

function handleButtonButton() {
  if (selectedInputType === inputType.B) return;
  if (selectedInputType === inputType.T) textButton.classList.toggle('clicked');

  selectedInputType = inputType.B;
  buttonButton.classList.toggle('clicked');
  readyCheck();
}

function handleStartButton() {
  if (readyState === true) {
    sessionStorage.setItem("vowelsChosen", vowelsChosen);
    sessionStorage.setItem("consonantsChosen", consonantsChosen);
    sessionStorage.setItem("inputType", selectedInputType);
    console.log("quiz started with vowelsChosen: ", vowelsChosen, " consonants chosen: ", consonantsChosen, " input type: ", selectedInputType);
    window.location.href = "quiz.html";
  }
}

// checking if user is allowed to start
function readyCheck() {
  if ((consonantsChosen || vowelsChosen) && 
  (selectedInputType === inputType.B || selectedInputType === inputType.T)) { 
    readyState = true;
  }

  else if ((consonantsChosen === null && vowelsChosen === null) && 
  ((selectedInputType !== inputType.B) && (selectedInputType !== inputType.T))) {
    readyState = false;
  }

  startButton.disabled = !readyState;   
}