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

digits = document.querySelectorAll(".digit");
display = document.querySelector("#display");
operators = document.querySelectorAll(".operator");
equals = document.querySelector("#equals");
ac = document.querySelector("#ac");
dot = document.querySelector("#dot");

function initiate() {
  a = "";
  b = "";
  operator = null;
  state = "S";
  display.textContent = "0";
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
        display.textContent = a;
        break;
      case "A":
        a += value;
        display.textContent = a;
        break;
      case "B":
        state = "C";
        b = value;
        display.textContent = b;
        break;
      case "C":
        b += value;
        display.textContent = b;
        break;
      case "R":
        state = "A";
        a = value;
        display.textContent = a;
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
          display.textContent = "ERROR";
        }
        else {
          a = format(operate(operator, Number(a), Number(b)));
          display.textContent = a;
        }
        break;
    }

    state = "B";
    operator = value;
  })
});

equals.addEventListener("click", e => {
  dot.disabled = false;
  
  switch (state) {
    case "C":
      if (operator === "divide" && b == 0) {
        initiate();
        display.textContent = "ERROR";
      } else {
        state = "R";
        a = format(operate(operator, Number(a), Number(b)));
        display.textContent = a;
      }
      break;
  }
});

ac.addEventListener("click", e => {
  initiate();
});