# Four-Operation Calculator (EdBytes FSD-04)

A clean, responsive, zero-dependency four-operation calculator built with HTML, CSS, and vanilla JavaScript for **EdBytes TASK-FSD-04**.

## Project Description

This application reads two numeric inputs dynamically, performs basic arithmetic (`+`, `−`, `×`, `÷`) using four dedicated JavaScript functions (`add`, `subtract`, `multiply`, `divide`), validates blank, malformed, and out-of-range inputs, and handles division by zero cleanly without producing `NaN` or `Infinity`.

An untouched copy of the original starter pack is preserved in [`starter-backup/`](starter-backup/).

## Features

- Two labeled numeric inputs (`First number` and `Second number`) supporting integers and decimals (`step="any"`).
- Four visually distinct operation buttons (`Add`, `Subtract`, `Multiply`, `Divide`) wired via `switch` to explicit functions:
  - `add(a, b)`
  - `subtract(a, b)`
  - `multiply(a, b)`
  - `divide(a, b)`
- Dynamic input validation:
  - Empty input in either field: `"Please enter both numbers."`
  - Malformed or non-finite numeric input: `"Please enter valid numbers."`
  - Division by zero: `"Cannot divide by zero!"`
- Accessible live output panel (`role="status"` and `aria-live="polite"`) showing both the evaluated expression and the formatted result or error message.
- Responsive card layout for desktop and mobile viewports with smooth hover and focus states.
- Works completely client-side with no backend or external dependencies.

## Technologies Used

- **HTML5** (`index.html`) — semantic structure, accessible labels, and live status region
- **CSS3** (`style.css`) — CSS custom properties, Flexbox/Grid layout, responsive media query, focus-visible styling
- **Vanilla JavaScript** (`app.js`) — strict mode, DOM event delegation, input validation, explicit arithmetic functions

## How to Run the Project

Because the project uses only relative paths (`style.css` and `app.js`) and no backend or build tools, you can run it either directly or via a local static server:

1. **Open directly in a browser**
   - Double-click `index.html`, or open `index.html` from your browser's **File → Open File...** menu.

2. **Serve locally (optional)**
   - With Node.js or VS Code Live Server:
     - Using VS Code: install/enable **Live Server** and click **Go Live** on `index.html`.
     - Or serve the project folder with any static HTTP server and open the local URL in your browser.

## Five Test Cases

| Test | Number 1 | Number 2 | Operation | Expected Result | Verified Output |
| --- | --- | --- | --- | --- | --- |
| 1 | 20 | 10 | Addition (`+`) | `30` | `30` |
| 2 | 50 | 20 | Subtraction (`−`) | `30` | `30` |
| 3 | 8 | 5 | Multiplication (`×`) | `40` | `40` |
| 4 | 100 | 4 | Division (`÷`) | `25` | `25` |
| 5 | 20 | 0 | Division (`÷`) | `Cannot divide by zero!` | `Cannot divide by zero!` |

Additional validation checks verified:
- Empty first input (`""`, `10`, Add) → `Please enter both numbers.`
- Empty second input (`10`, `""`, Subtract) → `Please enter both numbers.`
- Malformed input (`12e`, `5`, Add) → `Please enter valid numbers.`
- Arithmetic overflow (`1e308`, `10`, Multiply) → `Please enter valid numbers.`

## Project Structure

```text
.
├── index.html          # Calculator markup
├── style.css           # Responsive styling and button/result states
├── app.js              # Arithmetic functions, validation, and DOM wiring
├── README.md           # Project documentation
├── START-HERE.md       # Original starter instructions
├── EXAMPLE-OUTPUT.md   # Target summary guide
├── PASS-CHECKLIST.md   # Required completion checklist
├── guide.md            # Task guide
├── LICENSE.txt         # CC0 1.0 starter assets notice
└── starter-backup/     # Untouched backup of original starter files
```
