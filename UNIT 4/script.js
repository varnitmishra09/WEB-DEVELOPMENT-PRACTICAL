const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const errorBox = document.getElementById("errorBox");
const resultBox = document.getElementById("resultBox");

function calculateTotalAndPercentage(marks, maxPerSubject = 100) {
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const maxTotal = marks.length * maxPerSubject;
  const percentage = (total / maxTotal) * 100;
  return { total, percentage };
}

function getGrade(percentage) {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 50) return "D";
  return "F";
}

function showError(message) {
  errorBox.textContent = message;
  errorBox.style.display = "block";
  resultBox.style.display = "none";
}

calculateBtn.addEventListener("click", () => {
  const name = document.getElementById("studentName").value.trim();
  const markInputs = Array.from(document.querySelectorAll(".mark-input"));

  if (!name) {
    showError("Please enter the student name.");
    return;
  }

  const marks = [];
  for (let i = 0; i < markInputs.length; i++) {
    const raw = markInputs[i].value.trim();
    const value = Number(raw);

    if (raw === "" || Number.isNaN(value) || value < 0 || value > 100) {
      showError(`Subject ${i + 1} marks must be a number between 0 and 100.`);
      return;
    }
    marks.push(value);
  }

  errorBox.style.display = "none";

  const { total, percentage } = calculateTotalAndPercentage(marks);
  const grade = getGrade(percentage);

  document.getElementById("outName").textContent = name;
  document.getElementById("outTotal").textContent = total;
  document.getElementById("outPercentage").textContent = percentage.toFixed(2);
  document.getElementById("outGrade").textContent = grade;

  resultBox.style.display = "block";
});

resetBtn.addEventListener("click", () => {
  errorBox.style.display = "none";
  resultBox.style.display = "none";
});