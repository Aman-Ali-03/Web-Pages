const num = document.getElementById("num");
const fact = document.getElementById("fact");

function facto() {
  let numb = num.value;
  let factorial = 1;
  for (let i = 1; i <= numb; i++) {
    factorial = factorial * i;
  }
  fact.textContent = `Factorial of ${numb} is ${factorial}`;
}