// Dec 2026




// grab user input from session storage 
const qVowelsChosen = sessionStorage.getItem("vowelsChosen") === "true"; 
const qConsonantsChosen = sessionStorage.getItem("consonantsChosen") === "true";            // null if missing
const userInputType = sessionStorage.getItem("inputType");

// shuffle function (fisher-yates shuffle)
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
    explanationText.textContent = "Type the letter's romanization below.";
}

else if (userInputType === "2") {
    explanationText.textContent = "Press the button that corresponds to the letter's romanization.";
}

else {
    explanationText.textContent = "an error occured when trying to fetch the quiz.";
}

// question class
class Q {
    constructor(letter, q_ans, category, answered) {
    this.letter = letter;
    this.q_ans = q_ans;
    this.category = category;
    this.answered = false;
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

// display the quiz questions
function displayQuiz() {
    let curQuestion;
    let i = 0;
    let quizLength = quizBank.length; 
    shuffle(quizBank);

    curQuestion = quizBank.shift();
    //call show question
    //call get input
    //call handle ans
    //get next question (handle dequeue or shift or whatever)
}

function showQuestion() {

}

function handleAns() {

    //update queue, update # correct answers
}

function getTextInput() {

    // trim spaces and lowercase the answer 
    //pass handleAns the text that the user typed

}

function getButtonInput() {

    //pass handleAns the user's button input as text
}


//at the end display how many times a question was gotten wrong, then suggest to retry with only the difficult ones (later)