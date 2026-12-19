// Dec 2026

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
const q_bank = [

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

// user quiz settings
const mode = ["vowels", "consonants", "word_blocks"];

const input_type = ["text", "button", "speech"];

function createParagraph() {
  const para = document.createElement("p");
  para.textContent = "You clicked the button!";
  document.body.appendChild(para);
}

const buttons = document.querySelectorAll("button");

for (const button of buttons) {
  button.addEventListener("click", createParagraph);
}