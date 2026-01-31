const icon = document.getElementById("icon");
const SettingContent = document.getElementById("SettingContent");
let isDOBOpen = false;

const toggleDateOfBirth = () => {
  SettingContent.classList.toggle("hide");
  isDOBOpen = !isDOBOpen;
};

icon.addEventListener("click", toggleDateOfBirth);

const beforedob = document.getElementById("BeforeDOB");
const afterdob = document.getElementById("AfterDOB");
const dobButton = document.getElementById("dobButton");
const dobInput = document.getElementById("dobinput");

let dateofbirth = localStorage.getItem("dateofbirth")
  ? new Date(localStorage.getItem("dateofbirth"))
  : null;
let ageInterval;

// Function to Set and Store DOB
const setDateOfBirth = () => {
  const dateString = dobInput.value;
  dateofbirth = dateString ? new Date(dateString) : null;

  if (dateofbirth) {
    localStorage.setItem("dateofbirth", dateofbirth); // Save to localStorage
    beforedob.classList.add("hide");
    afterdob.classList.remove("hide");

    clearInterval(ageInterval);
    ageInterval = setInterval(updateAge, 1000);
  } else {
    beforedob.classList.remove("hide");
    afterdob.classList.add("hide");

    localStorage.removeItem("dateofbirth"); // Remove stored DOB
    clearInterval(ageInterval);
  }
};

dobButton.addEventListener("click", setDateOfBirth);

// Age Display Elements
const Year = document.getElementById("year");
const Month = document.getElementById("month");
const Week = document.getElementById("week");
const Day = document.getElementById("day");
const Hour = document.getElementById("hour");
const Minute = document.getElementById("minute");
const Second = document.getElementById("second");

const maketwodigitnum = (number) => {
  return number > 9 ? number : "0" + number;
};

// Function to Update Age
const updateAge = () => {
  if (!dateofbirth) return;

  const currentDate = new Date();
  const diff = currentDate - dateofbirth;

  const year = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
  const month = Math.floor(
    (diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30)
  );
  const week = Math.floor(
    (diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24 * 7)
  );
  const day = Math.floor(
    (diff % (1000 * 60 * 60 * 24 * 7)) / (1000 * 60 * 60 * 24)
  );
  const hour = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minute = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const second = Math.floor((diff % (1000 * 60)) / 1000);

  Year.innerHTML = maketwodigitnum(year);
  Month.innerHTML = maketwodigitnum(month);
  Week.innerHTML = maketwodigitnum(week);
  Day.innerHTML = maketwodigitnum(day);
  Hour.innerHTML = maketwodigitnum(hour);
  Minute.innerHTML = maketwodigitnum(minute);
  Second.innerHTML = maketwodigitnum(second);
};

// Check if DOB is already stored and start updating age immediately
if (dateofbirth) {
  beforedob.classList.add("hide");
  afterdob.classList.remove("hide");
  ageInterval = setInterval(updateAge, 1000);
}
