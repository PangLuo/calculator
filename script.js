const MAX_LENGTH = 12;
const PRECISION = 12;

const displayValue = document.querySelector("#display-value");
const backspace = document.querySelector("#backspace");
const ac = document.querySelector("#ac");
const digits = document.querySelectorAll(".digit");
const operators = document.querySelectorAll(".operator");
const dot = document.querySelector("#dot");
const equals = document.querySelector("#equals");

let a;
let b;
let operator;
let state;

function updateBackspace() {
  backspace.disabled = state !== "A" && state !== "C";
}

function reset() {
  displayValue.textContent = "0";
  state = "S";
  updateBackspace();
  a = "";
  b = "";
  operator = null;
  setActiveOperator(null);
  dot.disabled = false;
}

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

function format(n) {
  return String(Number(n.toPrecision(PRECISION)));
}

function setActiveOperator(activeButton) {
  operators.forEach(button => {
    button.classList.toggle("active", button === activeButton);
  });
}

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

ac.addEventListener("click", () => {
  reset();
});

digits.forEach(button => {
  button.addEventListener("click", () => {
    const current = state === "A" ? a : state === "C" ? b : "";   // new
    if (current.length >= MAX_LENGTH) return;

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

    state = "B";
    updateBackspace();
    operator = button.dataset.value;
    setActiveOperator(button);
    dot.disabled = false;
  });
});

equals.addEventListener("click", () => {
  if (state !== "C" || !calculate()) return;

  state = "R";
  updateBackspace();
  setActiveOperator(null);
  dot.disabled = false;
});

reset();

// Keyboard support

const KEY_SELECTORS = {
  "+": '[data-value="plus"]',
  "-": '[data-value="minus"]',
  "*": '[data-value="multiply"]',
  "/": '[data-value="divide"]',
  ".": "#dot",
  "=": "#equals",
  "Enter": "#equals",
  "Backspace": "#backspace",
  "Escape": "#ac",
};

for (let i = 0; i <= 9; i++) {
  KEY_SELECTORS[i] = `.digit[data-value="${i}"]`;
}

document.addEventListener("keydown", event => {
  // leave browser shortcuts alone, such as Cmd + - to zoom
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  // let Enter press a button that was reached with Tab
  if (event.key === "Enter" && event.target.matches("button")) return;

  const selector = KEY_SELECTORS[event.key];
  if (!selector) return;

  event.preventDefault(); // e.g. stops "/" opening quick find in Firefox
  document.activeElement.blur();
  document.querySelector(selector).click();
});

document.querySelectorAll("#calculator button").forEach(button => {
  button.addEventListener("mousedown", event => event.preventDefault());
});
