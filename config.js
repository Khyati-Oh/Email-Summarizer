const summarizeBtn = document.getElementById("summarize");
const result = document.getElementById("result");

summarizeBtn.addEventListener("click", () => {
  result.innerHTML = `<div class="loader"></div>`;
});
