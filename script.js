// Elements
const dayIn = document.getElementById("day");
const monthIn = document.getElementById("month");
const yearIn = document.getElementById("year");
const message = document.getElementById("message");
const calcButton = document.getElementById("calc-button");
const daysLabel = document.getElementById("days");
const monthsLabel = document.getElementById("months");
const yearsLabel = document.getElementById("years");

// Current date
let currentDate = new Date();
let error = false;

const validation = () => {
  const day = Number(dayIn.value);
  const month = Number(monthIn.value);
  const year = Number(yearIn.value);

  if (year > currentDate.getFullYear()) {
    message.textContent = "Año inválido";
    error = true;
  } else if (
    month <= 0 ||
    month > 12 ||
    (month > currentDate.getMonth() + 1 && year === currentDate.getFullYear())
  ) {
    message.textContent = "Mes inválido";
    error = true;
  } else if (
    day <= 0 ||
    day > 31 ||
    (day > currentDate.getDate() &&
      month === currentDate.getMonth() + 1 &&
      year === currentDate.getFullYear())
  ) {
    message.textContent = "Día inválido";
    error = true;
  } else {
    message.textContent = "";
    error = false;
  }
};

calcButton.addEventListener("click", (e) => {
  e.preventDefault();
  let userDate = new Date(`${monthIn.value}/${dayIn.value}/${yearIn.value}`);

  validation();

  // Calculating age
  let years = currentDate.getFullYear() - userDate.getFullYear();
  let months = currentDate.getMonth() - userDate.getMonth();
  let days = currentDate.getDate() - userDate.getDate();

  if (days < 0) {
    months--;
    const previousMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      0
    );
    days += previousMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  if (!error) {
    daysLabel.textContent = `${days} días`;
    monthsLabel.textContent = `${months} meses`;
    yearsLabel.textContent = `${years} años`;
  }
});
