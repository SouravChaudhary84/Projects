let questionEl = document.getElementById("question");
let inputEl = document.getElementById("input");
let sBtn = document.getElementById("sbtn");
let countEl = document.getElementById("count");
let score = parseInt(localStorage.getItem("score")) || 0; // get score from localStorage or 0
let storedAnswer;

countEl.textContent = score; // update UI with stored score

const randomNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const generateQuestion = () => {
  const randomNumber1 = randomNumber(1, 10);
  const randomNumber2 = randomNumber(1, 10);
  const operationType = randomNumber(1, 4); // 1 = multiply, 2 = add, 3 = divide, 4 = subtract

  let firstNumber;
  let secondNumber;

  // Ensure subtraction and division don't result in negative or confusing values(operationType >=3)
  if (randomNumber1 > randomNumber2 && operationType >= 3) {
    firstNumber = randomNumber1;
    secondNumber = randomNumber2;
  } else {
    firstNumber = randomNumber2;
    secondNumber = randomNumber1;
  }

  let question;
  let answer;

  if (operationType === 1) {
    question = `What is ${firstNumber} multiplied by ${secondNumber}?`;
    answer = firstNumber * secondNumber;
  } else if (operationType === 2) {
    question = `What is ${firstNumber} added to ${secondNumber}?`;
    answer = firstNumber + secondNumber;
  } else if (operationType === 3) {
    question = `What is ${firstNumber} divided by ${secondNumber}?`;
    answer = parseFloat((firstNumber / secondNumber).toFixed(2)); // limit to 2 decimals
  } else {
    question = `What is ${firstNumber} subtracted by ${secondNumber}?`;
    answer = firstNumber - secondNumber;
  }

  return { question, answer };
};

const showQuestion = () => {
  const { question, answer } = generateQuestion();
  questionEl.textContent = question;
  storedAnswer = answer;
};

showQuestion();

sBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const userAnswer = parseInt(inputEl.value);

  if (userAnswer === "" || isNaN(userAnswer)) {
    alert("Please enter a number");
    return;
  }

  if (userAnswer === storedAnswer) {
    score++;
    Toastify({
      text: `Your are wrong and your score is ${score}`,
      gravity: "bottom",
      position: "center",
      style: {
        background: "linear-gradient(to right, #00b09b, #96c93d)",
      },
    }).showToast();
  } else {
    score--;
    Toastify({
      text: `Your are wrong and your score is ${score}`,
      gravity: "bottom",
      position: "center",
      style: {
        background: "linear-gradient(to right, #e33217, #ff001e)",
      },
    }).showToast();
    alert("Wrong Answer");
  }

  localStorage.setItem("score", score); // save to localStorage
  countEl.textContent = score;
  inputEl.value = "";
  showQuestion();
});
