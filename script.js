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

const digits = document.querySelectorAll(".digit");
const displayValue = document.querySelector("#display-value");
const displayOperator = document.querySelector("#display-operator");
const operators = document.querySelectorAll(".operator");
const equals = document.querySelector("#equals");
const ac = document.querySelector("#ac");
const dot = document.querySelector("#dot");
const backspace = document.querySelector("#backspace");

function initiate() {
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

initiate();

digits.forEach(button => {
  button.addEventListener("click", e => {
    const value = button.dataset.value;
    if (value === ".") {
      dot.disabled = true;
    }

    switch (state) {
      case "S":
        state = "A";
        a = value;
        displayValue.textContent = a;
        break;
      case "A":
        if (a === "0" && value !== "dot") {
          a = "";
        }
        a += value;
        displayValue.textContent = a;
        break;
      case "B":
        state = "C";
        b = value;
        displayValue.textContent = b;
        break;
      case "C":
        if (b === "0" && value !== "dot") {
          b = "";
        }
        b += value;
        displayValue.textContent = b;
        break;
      case "R":
        state = "A";
        a = value;
        displayValue.textContent = a;
        break;
    }
  })
});

operators.forEach(button => {
  button.addEventListener("click", e => {
    const value = button.dataset.value;
    dot.disabled = false;

    switch (state) {
      case "S":
        return;
      case "C":
        if (operator === "divide" && b == 0) {
          initiate();
          displayValue.textContent = "ERROR";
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

equals.addEventListener("click", e => {
  dot.disabled = false;

  switch (state) {
    case "C":
      if (operator === "divide" && b == 0) {
        initiate();
        displayValue.textContent = "ERROR";
      } else {
        state = "R";
        a = format(operate(operator, Number(a), Number(b)));
        displayValue.textContent = a;
        displayOperator.textContent = "N/A";
      }
      break;
  }
});

ac.addEventListener("click", e => {
  initiate();
});

backspace.addEventListener("click", e => {
  switch (state) {
    case "S":
      break;
    case "A":
    case "B":
    case "R":
      if (a.length == 1) {
        initiate();
      } else {
        a = a.slice(0, -1);
        operator = null;
        state = "A";
        displayValue.textContent = a;
        displayOperator.textContent = "N/A";
        if (!a.includes(".")) {
          dot.disabled = false;
        }
      }
      break;
    case "C":
      if (b.length == 1) {
        b = "";
        state = "B";
        displayValue.textContent = a;
        dot.disabled = false;
      } else {
        b = b.slice(0, -1);
        displayValue.textContent = b;
        if (!b.includes(".")) {
          dot.disabled = false;
        }
      }
      displayOperator.textContent = button.textContent;
      break;
  }
});
