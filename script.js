
// Get the calculator display
const display = document.querySelector(".display");

// Get all calculator buttons
const buttons = document.querySelectorAll("button");

// Handle button clicks
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        // Clear everything
        if (button.classList.contains("clear")) {
            display.value = "";
            return;
        }

        // Delete last character
        if (button.classList.contains("delete")) {
            display.value = display.value.slice(0, -1);
            return;
        }

        // Calculate result
        if (button.classList.contains("equal")) {
            calculate();
            return;
        }

        // Percentage
        if (value === "%") {
            if (display.value !== "") {
                display.value = String(
                    Number(display.value) / 100
                );
            }
            return;
        }

        // Add input to display
        display.value += value;
    });

});

// Calculation function
function calculate() {
    try {

        const expression = display.value;

        // Allow only calculator characters
        if (!/^[0-9+\-*/.()\s]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        // Calculate using JavaScript
        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        // Check invalid results
        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        // Display result
        display.value = Number(result.toFixed(10));

    } catch (error) {
        display.value = "Error";

        setTimeout(() => {
            display.value = "";
        }, 1500);
    }
}

// Keyboard support
document.addEventListener("keydown", event => {

    const key = event.key;

    // Number and operator input
    if (/^[0-9+\-*/.]$/.test(key)) {
        display.value += key;
    }

    // Calculate using Enter
    else if (key === "Enter" || key === "=") {
        calculate();
    }

    // Delete using Backspace
    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    // Clear using Escape
    else if (key === "Escape") {
        display.value = "";
    }

});
