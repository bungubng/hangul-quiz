// Dec 2026




// grab user input from session storage 
const qVowelsChosen = sessionStorage.getItem("vowelsChosen") === "true"; 
const qConsonantsChosen = sessionStorage.getItem("consonantsChosen") === "true";            // null if missing
const userInputType = sessionStorage.getItem("inputType");

// html getters (fieldinput is the actual user input, textForm is the container)
const textForm = document.getElementById("text-input");
const fieldInput = document.getElementById("user-text-input");
const buttonInput = document.getElementById("button-input");

textForm.hidden = (userInputType !== "1");
buttonInput.hidden = (userInputType !== "2");

// submit for when user presses enter, preventDefault to prevent reloads, give handleAns the fieldInput value, then clear after 
textForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleAns(fieldInput.value);
    fieldInput.value = "";
});

// quiz control variables
let curQuestion;
let questionElement = document.getElementById("quiz-question");

// sound effect from u_o8xh7gwsrj on pixabay
const correctSound = new Audio("../sound/correct_sound.mp3");
correctSound.volume = 0.7;

// shuffle function (fisher-yates shuffle from geeksbygeeks)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// blurb text based on input type
let explanationText = document.getElementById("blurb-text");
console.log(userInputType);

if (userInputType === "1") {
    explanationText.textContent = "• Type the letter's romanization below, and press enter to submit.\n";
}

else if (userInputType === "2") {
    explanationText.textContent = "• Press the button that corresponds to the letter's romanization.\n";
}

else {
    explanationText.textContent = "• an error occured when trying to fetch the quiz input type.\n";
}

explanationText.textContent += "• If you get a question wrong, it will come back later.\n• Keep answering until you get all of them correct!";

// question class
class Q {
    constructor(letter, qAns, category, answered, attempts) {
    this.letter = letter;
    this.qAns = qAns;
    this.category = category;
    this.answered = false;
    this.attempts = 0;
    }
};

// question bank
const Qbank = [

    new Q("ㄱ", ["g", "k"], "consonant"),
    new Q("ㄴ", ["n"], "consonant"),
    new Q("ㄷ", ["d", "t"], "consonant"),
    new Q("ㄹ", ["r", "l"], "consonant"),
    new Q("ㅁ", ["m"], "consonant"),
    new Q("ㅂ", ["b", "p"], "consonant"),
    new Q("ㅅ", ["s"], "consonant"),
    new Q("ㅇ", ["ng", ""], "consonant"),
    new Q("ㅈ", ["j"], "consonant"),
    new Q("ㅊ", ["ch"], "consonant"),
    new Q("ㅋ", ["k"], "consonant"),
    new Q("ㅌ", ["t"], "consonant"),
    new Q("ㅍ", ["p"], "consonant"),
    new Q("ㅎ", ["h"], "consonant"),

    new Q("ㄲ", ["kk"], "consonant"),
    new Q("ㄸ", ["tt"], "consonant"),
    new Q("ㅃ", ["pp"], "consonant"),
    new Q("ㅆ", ["ss"], "consonant"),
    new Q("ㅉ", ["jj"], "consonant"),

    new Q("ㅏ", ["a"], "vowel"),
    new Q("ㅑ", ["ya"], "vowel"),
    new Q("ㅓ", ["eo"], "vowel"),
    new Q("ㅕ", ["yeo"], "vowel"),
    new Q("ㅗ", ["o"], "vowel"),
    new Q("ㅛ", ["yo"], "vowel"),
    new Q("ㅜ", ["u"], "vowel"),
    new Q("ㅠ", ["yu"], "vowel"),
    new Q("ㅡ", ["eu"], "vowel"),
    new Q("ㅣ", ["i"], "vowel"),

    new Q("ㅐ", ["ae"], "vowel"), 
    new Q("ㅒ", ["yae"], "vowel"),
    new Q("ㅔ", ["e"], "vowel"),
    new Q("ㅖ", ["ye"], "vowel"),
    new Q("ㅘ", ["wa"], "vowel"),
    new Q("ㅙ", ["wae"], "vowel"),
    new Q("ㅚ", ["oe"], "vowel"),
    new Q("ㅝ", ["wo"], "vowel"),
    new Q("ㅞ", ["we"], "vowel"),
    new Q("ㅟ", ["wi"], "vowel"),
    new Q("ㅢ", ["ui"], "vowel")
];

// filter quiz array 

let quizBank = Qbank;

if (qVowelsChosen && !qConsonantsChosen) {
    quizBank = Qbank.filter(Q => Q.category === "vowel");
}

else if (!qVowelsChosen && qConsonantsChosen) {
    quizBank = Qbank.filter(Q => Q.category === "consonant");
}

// quiz state saving and restoring
const saved = localStorage.getItem("quizProgress");

if (saved !== null) {
    const state = JSON.parse(saved);

state.attempts.forEach(([letter, attempts]) => { // restore saved attempts into each object in Qbank
    const q = Qbank.find(q => q.letter === letter);
    if (q) q.attempts = attempts;
});

quizBank = state.remaining // for each saved letter, finds the matching question from Qbank (which has # attempts) and pushes it onto a new list (quizBank)
    .map(letter => Qbank.find(q => q.letter === letter))
    .filter(q => q !== undefined);
}

// dispay the initial question and shuffle
shuffle(quizBank);
displayQuiz();

// progress bar
let quizLen = quizBank.length;
let numRightAns = 0;
let width = 0;
const bar = document.getElementById("progress-bar");
const barContainer = document.getElementById("progress-bar-container");

// main quiz flow 
function displayQuiz() {

    if (quizBank.length === 0) {
        handleQuizEnd();
    }
    curQuestion = quizBank.shift();
    questionElement.textContent = curQuestion.letter;
    console.log(quizBank);
}

function handleAns(ansString) {

    cleanAnsString = ansString.trim().toLowerCase();
    console.log(curQuestion.qAns);

    if (!curQuestion.qAns.includes(cleanAnsString)) {
        quizBank.push(curQuestion);

        barContainer.classList.add("incorrect");
        bar.hidden = true;
        barContainer.addEventListener("animationend", () => {
            barContainer.classList.remove("incorrect");
            bar.hidden = false;
        }, {once: true});
    }

    else if (curQuestion.qAns.includes(cleanAnsString)) {
        numRightAns++;

        bar.classList.add("correct");
        correctSound.currentTime = 0;
        correctSound.play();

        bar.addEventListener("animationend", () => {
            bar.classList.remove("correct");
        }, {once: true});
            bar.style.width = `${width + ((numRightAns/quizLen) * 100)}%`;
    }

    saveProgress();
    displayQuiz();
}

function getButtonInput() {
    //pass handleAns the user's button input as text
}

function saveProgress() {
    const state = {
        vowels: qVowelsChosen,
        consonants: qConsonantsChosen,
        inputType: userInputType,
        remaining: quizBank.map(q => q.letter), // saves all the letters currently inside quizBank into remaining
        attempts: Qbank.map(q => [q.letter, q.attempts]) // maps each Q object's letter and attempts into attempts
    };
    localStorage.setItem("quizProgress", JSON.stringify(state));
}

function handleQuizEnd() {
    quizLen = quizBank.length;
    numRightAns = 0;

    localStorage.removeItem("quizProgress");
}