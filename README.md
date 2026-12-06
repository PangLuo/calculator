# Calculator

This repo has the code for a basic calculator.

![Screenshot of the calculator](screenshot.jpg)

Its core is a finite state machine (FSM), shown below.

## State machine

```mermaid
stateDiagram-v2
    [*] --> S
    S --> S : operator, =
    S --> A : digit
    A --> A : digit, =
    A --> B : operator
    B --> B : operator, =
    B --> C : digit
    C --> C : digit
    C --> B : operator
    C --> R : =
    R --> A : digit
    R --> B : operator
    R --> R : =
```

| State | Meaning |
|---|---|
| **S** | Start, nothing entered yet |
| **A** | Typing the first number |
| **B** | Operator chosen, waiting for the second number |
| **C** | Typing the second number |
| **R** | Result is showing |

Notes:

- "digit" includes the decimal point.
- In **B**, pressing an operator replaces the pending one.
- In **C**, pressing an operator calculates the result first, then moves to **B**.
- AC returns to **S** from any state.
- Backspace works only in **A** and **C**.

## Keyboard shortcuts

| Key | Action |
|---|---|
| `0` to `9`, `.` | Digit and decimal point |
| `+` `-` `*` `/` | Operators |
| `=` or `Enter` | Equals |
| `Backspace` | Delete last character |
| `Escape` | AC |

## Run it

Open `index.html` in a browser.
