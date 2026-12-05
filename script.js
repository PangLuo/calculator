const DECIMAL_PLACES = 10;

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

function deleteLastChar(text) {
  const next = text.slice(0, -1);
  return next === "-0" ? "0" : next;
}

const digits = document.querySelectorAll(".digit");
const displayValue = document.querySelector("#display-value");
const displayOperator = document.querySelector("#display-operator");
const operators = document.querySelectorAll(".operator");
const equals = document.querySelector("#equals");
const ac = document.querySelector("#ac");
const dot = document.querySelector("#dot");
const backspace = document.querySelector("#backspace");

function reset() {
  a = "";
  b = "";
  operator = null;
  state = "S";
  displayValue.textContent = "0";
  displayOperator.textContent = "N/A";
  dot.disabled = false;
}

let a;
let b;
let operator;
let state;

reset();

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
  })
});

operators.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    dot.disabled = false;

    switch (state) {
      case "S":
        return;
      case "C":
        if (operator === "divide" && b == 0) {
          reset();
          displayValue.textContent = "ERROR";
          return;
        }
        else {
          a = format(operate(operator, Number(a), Number(b)));
          displayValue.textContent = a;
        }
        break;
    }

    state = "B";
    operator = value;
    displayOperator.textContent = button.textContent;
  })
});

equals.addEventListener("click", () => {
  switch (state) {
    case "C":
      if (operator === "divide" && b == 0) {
        reset();
        displayValue.textContent = "ERROR";
      } else {
        dot.disabled = false;
        state = "R";
        a = format(operate(operator, Number(a), Number(b)));
        displayValue.textContent = a;
        displayOperator.textContent = "N/A";
      }
      break;
  }
});

ac.addEventListener("click", () => {
  reset();
});

backspace.addEventListener("click", () => {
  switch (state) {
    case "S":
      break;
    case "A":
    case "B":
    case "R":
      if (a.includes("e")) {
        break; // ignore when a is too big or too small
      }
      if (a.length == 1 || (a.length === 2 && a.startsWith("-"))) {
        reset();
      } else {
        a = deleteLastChar(a);
        operator = null;
        state = "A";
        displayValue.textContent = a;
        displayOperator.textContent = "N/A";
        dot.disabled = a.includes(".");
      }
      break;
    case "C":
      if (b.length == 1) {
        b = "";
        state = "B";
        displayValue.textContent = a;
        dot.disabled = false;
      } else {
        b = deleteLastChar(b);
        displayValue.textContent = b;
        dot.disabled = b.includes(".");
      }
      break;
  }
});
