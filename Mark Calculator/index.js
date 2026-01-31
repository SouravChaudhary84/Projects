// Step 1: Form ko JavaScript se connect karna
const calculateForm = document.getElementById("CalForm");

// Step 2: Jab form submit ho (calculate button dabaye)
const CalculateMarks = (event) => {
  event.preventDefault(); // page reload na ho

  // Step 3: Sabhi subjects ke marks lena
  const formData = new FormData(calculateForm); // form ka data uthaya
  const Data = {}; // ek object banaya

  formData.forEach((value, key) => {
    Data[key] = +value; // value ko number mein convert kiya
  });

  // Step 4: Sabhi marks ka array banaya
  const marksArray = Object.values(Data);

  // Step 5: Maximum possible marks nikale (har subject 100 marks ka)
  const maxMarks = marksArray.length * 100;

  // Step 6: Total marks aur fail check
  let totalMarks = 0;
  let isFail = false;

  for (let mark of marksArray) {
    totalMarks += mark; // sab marks jod diye
    if (mark < 33) {
      isFail = true; // agar koi subject me 33 se kam, to fail
    }
  }

  // Step 7: Percentage nikala
  const percentage = (totalMarks / maxMarks) * 100;

  // Step 8: Grade decide kiya
  let grade = "";
  if (isFail) {
    grade = "F";
  } else if (percentage >= 90) {
    grade = "A+";
  } else if (percentage >= 80) {
    grade = "A";
  } else if (percentage >= 70) {
    grade = "B";
  } else if (percentage >= 60) {
    grade = "C";
  } else {
    grade = "D";
  }

  // Step 9: Agar purana result dikh raha hai to hata do
  const oldResult = document.querySelector(".result");
  if (oldResult) {
    oldResult.remove();
  }

  // Step 10: Result dikhane ke liye ek naya box banaya
  const resultEl = document.createElement("div");
  resultEl.className = "result";
  resultEl.style.padding = "10px";
  resultEl.style.marginTop = "10px";
  resultEl.style.borderRadius = "8px";
  resultEl.style.fontWeight = "bold";

  // Step 11: Pass ya Fail ke hisaab se color aur message set kiya
  if (isFail) {
    resultEl.style.backgroundColor = "#ffcccc"; // red shade
    resultEl.style.color = "#cc0000";
    resultEl.innerText = `You have failed. Total Marks: ${totalMarks}/${maxMarks}. Percentage: ${percentage.toFixed(
      2
    )}%. Grade: ${grade}`;
  } else {
    resultEl.style.backgroundColor = "#ccffcc"; // green shade
    resultEl.style.color = "#006600";
    resultEl.innerText = `Congratulations! You passed. Total Marks: ${totalMarks}/${maxMarks}. Percentage: ${percentage.toFixed(
      2
    )}%. Grade: ${grade}`;
  }

  // Step 12: Form ke neeche result show kar diya
  calculateForm.after(resultEl);
};

// Step 13: Jab form submit ho, to CalculateMarks function chale
calculateForm.addEventListener("submit", CalculateMarks);

// Step 14: Form submit hone par ".text" class wali line ko hata do (like instruction message)
calculateForm.addEventListener("submit", () => {
  const HideTextEl = document.querySelector(".text");
  if (HideTextEl) {
    HideTextEl.remove();
  }
});

// Step 15: Reset button dabane par result hata do
const resetButton = document.getElementById("reset");
resetButton.addEventListener("click", () => {
  const resultEl = document.querySelector(".result");
  if (resultEl) {
    resultEl.remove();
  }
  const showTextEl = document.querySelector(".text");
  if (showTextEl) {
    showTextEl.style.display = "block"; // text ko wapas dikhana
  }
});
