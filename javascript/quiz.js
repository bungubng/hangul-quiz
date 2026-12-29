// Dec 2026




// grab user input from session storage 
const qVowelsChosen = sessionStorage.getItem("vowelsChosen") === "true"; 
const qConsonantsChosen = sessionStorage.getItem("consonantsChosen") === "true";            // null if missing
const userInputType = sessionStorage.getItem("inputType");

// user answer inputs (fieldinput is the actual user input, textForm is the container)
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
// button input to be added 

// quiz control variables
let curQuestion;
let questionElement = document.getElementById("quiz-question");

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

explanationText.textContent += "• If you get a question wrong, it will come back later.\n• Keep answering until all questions are marked correct!";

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

let quizBank = Qbank;

// filter quiz array 
if (qVowelsChosen && !qConsonantsChosen) {
    quizBank = Qbank.filter(Q => Q.category === "vowel");
}

else if (!qVowelsChosen && qConsonantsChosen) {
    quizBank = Qbank.filter(Q => Q.category === "consonant");
}

shuffle(quizBank);

//dispay the initial question
displayQuiz();

function displayQuiz() {
    // if quizbank empty go to endpage
    curQuestion = quizBank.shift();
    questionElement.textContent = curQuestion.letter;
    console.log(quizBank);
    //get next question (handle dequeue or shift or whatever)
}

function handleAns(ansString) {

    cleanAnsString = ansString.trim().toLowerCase();
    console.log(curQuestion);
    console.log(curQuestion.qAns);
    console.log(ansString);
    if (!curQuestion.qAns.includes(cleanAnsString)) {
        quizBank.push(curQuestion);
        console.log("wrong answer");
    }
    else if (curQuestion.qAns.includes(cleanAnsString)) {
        console.log("correct answer");
    }
    displayQuiz();
}

function getButtonInput() {

    //pass handleAns the user's button input as text
}


//at the end display how many times a question was gotten wrong, then suggest to retry with only the difficult ones (later)