let display = document.getElementById("display");

function appendNumber(num) {
    if (display.value === "0") {
        display.value = num;
    } else {
        display.value += num;
    }
}

function appendOperator(op) {
    let lastChar = display.value.slice(-1);

    if ("+-*/%".includes(lastChar)) {
        display.value = display.value.slice(0, -1) + op;
    } else {
        display.value += op;
    }
}

function appendDot() {
    let parts = display.value.split(/[\+\-\*\/]/);
    let lastPart = parts[parts.length - 1];

    if (!lastPart.includes(".")) {
        display.value += ".";
    }
}

function clearDisplay() {
    display.value = "0";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    if (display.value === "") display.value = "0";
}

// 🔥 Real calculator % behavior
function handlePercentage(expression) {
    return expression.replace(/(\d+(\.\d+)?)%/g, (match, num) => {
        return `(${num}/100)`;
    });
}

function calculate() {
    try {
        let expr = display.value;

        expr = expr.replace(/÷/g, "/");

        // Advanced % logic
        expr = expr.replace(/(\d+(\.\d+)?)([\+\-\*\/])(\d+(\.\d+)?)%/g,
            (match, num1, _, operator, num2) => {

                num1 = parseFloat(num1);
                num2 = parseFloat(num2);

                if (operator === "+" || operator === "-") {
                    return `${num1} ${operator} (${num1} * ${num2} / 100)`;
                } else {
                    return `${num1} ${operator} (${num2} / 100)`;
                }
            });

        // Simple % fallback
        expr = expr.replace(/(\d+(\.\d+)?)%/g, "($1/100)");

        display.value = eval(expr);

    } catch {
        display.value = "Error";
    }
}

function handlePercent() {
    try {
        let expr = display.value;

        // Replace ÷
        expr = expr.replace(/÷/g, "/");

        // Match: number operator number
        let match = expr.match(/(\d+(\.\d+)?)([\+\-\*\/])(\d+(\.\d+)?)$/);

        if (match) {
            let num1 = parseFloat(match[1]);
            let operator = match[3];
            let num2 = parseFloat(match[4]);

            let result;

            if (operator === "+" || operator === "-") {
                result = operator === "+"
                    ? num1 + (num1 * num2 / 100)
                    : num1 - (num1 * num2 / 100);
            } else if (operator === "*") {
                result = num1 * (num2 / 100);
            } else if (operator === "/") {
                result = num1 / (num2 / 100);
            }

            display.value = result;
        } else {
            // Single number case: 50% → 0.5
            let num = parseFloat(expr);
            display.value = num / 100;
        }

    } catch {
        display.value = "Error";
    }
}

document.addEventListener("keydown", function (e) {
    let key = e.key;

    highlightButton(key);

    // Numbers
    if (!isNaN(key)) {
        appendNumber(key);
    }

    // Operators
    else if (["+", "-", "*", "/"].includes(key)) {
        appendOperator(key);
    }

    // Decimal
    else if (key === ".") {
        appendDot();
    }

    // Enter → Calculate
    else if (key === "Enter") {
        e.preventDefault(); // prevent form submit
        calculate();
    }

    // Backspace → Delete
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape → Clear
    else if (key === "Escape") {
        clearDisplay();
    }

    // Percentage
    else if (key === "%") {
        handlePercent();
    }

    else if (key === "/") {
        appendOperator("÷");
    }
});

function highlightButton(value) {
    let buttons = document.querySelectorAll("button");
    buttons.forEach(btn => {
        if (btn.innerText === value) {
            btn.classList.add("active");
            setTimeout(() => btn.classList.remove("active"), 150);
        }
    });
}
