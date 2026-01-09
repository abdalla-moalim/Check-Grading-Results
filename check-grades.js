const myResults = document.getElementById("myResults");
const checkResultsBtn = document.getElementById("checkResultsBtn");
const displayResults = document.getElementById("displayResults");
let score;

checkResultsBtn.onclick = function () {
  score = parseInt(myResults.value);
  if (score >= 90) {
    displayResults.textContent = `Grade A`;
  } else if (score >= 75) {
    displayResults.textContent = `Grade B`;
  } else if (score >= 60) {
    displayResults.textContent = `Grade C`;
  } else {
    displayResults.textContent = `Fail`;
  }
};
