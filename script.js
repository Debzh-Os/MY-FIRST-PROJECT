let count = 0;

const countDisplay = document.getElementById("count");

function updateCount() {
  countDisplay.textContent = count;
}

document.getElementById("increase").addEventListener("click", function () {
  count++;
  updateCount();
});

document.getElementById("decrease").addEventListener("click", function () {
  count--;
  updateCount();
});

document.getElementById("reset").addEventListener("click", function () {
  count = 0;
  updateCount();
});
