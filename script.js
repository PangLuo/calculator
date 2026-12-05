const DECIMAL_PLACES = 10;

const digits = document.querySelectorAll(".digit");
const displayValue = document.querySelector("#display-value");
const displayOperator = document.querySelector("#display-operator");
const operators = document.querySelectorAll(".operator");
const equals = document.querySelector("#equals");
const ac = document.querySelector("#ac");
const dot = document.querySelector("#dot");
const backspace = document.querySelector("#backspace");

let a;
let b;
let operator;
let state;

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function operate(operator, a, b) {
  let ans;
  switch (operator) {
    case "plus":
      ans = add(a, b);
      break;
    case "minus":
      ans = subtract(a, b);
      break;
    case "multiply":
      ans = multiply(a, b);
      break;
    case "divide":
      ans = divide(a, b);
      break;
  }
  return ans;
}

function format(n) {
  return String(Number(n.toFixed(DECIMAL_PLACES)));
}

function reset() {
  a = "";
  b = "";
  operator = null;
  state = "S";
  displayValue.textContent = "0";
  displayOperator.textContent = "N/A";
  dot.disabled = false;
  updateBackspace();
}

function calculate() {
  const result = operate(operator, Number(a), Number(b));
  if (!Number.isFinite(result)) {
    reset();
    displayValue.textContent = "ERROR";
    return false;
  }
  a = format(result);
  displayValue.textContent = a;
  return true;
}

function updateBackspace() {
  backspace.disabled = state !== "A" && state !== "C";
}

digits.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    if (value === ".") {
      dot.disabled = true;
    }

    switch (state) {
      case "S":
      case "R":
        state = "A";
        a = value === "." ? "0." : value;
        displayValue.textContent = a;
        break;
      case "A":
        if (a === "0" && value !== ".") {
          a = "";
        }
        a += value;
        displayValue.textContent = a;
        break;
      case "B":
        state = "C";
        b = value === "." ? "0." : value;
        displayValue.textContent = b;
        break;
      case "C":
        if (b === "0" && value !== ".") {
          b = "";
        }
        b += value;
        displayValue.textContent = b;
        break;
    }

    updateBackspace();
  })
});

operators.forEach(button => {
  button.addEventListener("click", () => {
    if (state === "S") return;
    if (state === "C" && !calculate()) return;

    dot.disabled = false;
    state = "B";
    operator = button.dataset.value;
    displayOperator.textContent = button.textContent;
    updateBackspace();
  });
});

equals.addEventListener("click", () => {
  if (state !== "C" || !calculate()) return;

  dot.disabled = false;
  state = "R";
  displayOperator.textContent = "N/A";
  updateBackspace();
});

ac.addEventListener("click", () => {
  reset();
});

backspace.addEventListener("click", () => {
  if (state === "A") {
    a = a.slice(0, -1);
    if (a === "") {
      reset();
    } else {
      displayValue.textContent = a;
      dot.disabled = a.includes(".");
    }
  } else if (state === "C") {
    b = b.slice(0, -1);
    if (b === "") {
      state = "B";
      displayValue.textContent = a;
    } else {
      displayValue.textContent = b;
    }
    dot.disabled = b.includes(".");
  }
  updateBackspace();
});

reset();
