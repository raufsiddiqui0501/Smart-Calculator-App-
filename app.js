// ===== GET ELEMENTS =====
const display1 = document.getElementById("display1");
const displaySecondary = document.getElementById("displaySecondary");
const clearBtn = document.getElementById("clearBtn");
const delBtn = document.getElementById("delBtn");
const equalsBtn = document.getElementById("equalsBtn");
const sqrtBtn = document.getElementById("sqrtBtn");
const themeBtn = document.getElementById("themeBtn");
const calculator = document.querySelector('.calculator');

let currentTheme = 'dark';

// ===== PRESS FUNCTION =====
function press(val) {
    // Clear error state
    if (display1.value === "Error") {
        display1.value = "";
        displaySecondary.textContent = "";
    }
    
    // Prevent multiple operators in a row
    const lastChar = display1.value.slice(-1);
    const operators = ['+', '-', '*', '/', '%'];
    
    if (operators.includes(val) && operators.includes(lastChar)) {
        return;
    }
    
    // Add value to display
    display1.value += val;
    
    // Animate display
    display1.style.transform = "scale(1.05)";
    setTimeout(() => {
        display1.style.transform = "scale(1)";
    }, 100);
}

// ===== CLEAR DISPLAY =====
function cleardisplay() {
    display1.value = "";
    displaySecondary.textContent = "";
    
    // Animation
    calculator.style.animation = "shake 0.3s";
    setTimeout(() => {
        calculator.style.animation = "";
    }, 300);
}

// ===== DELETE CHARACTER =====
function delchar() {
    if (display1.value === "Error") {
        display1.value = "";
        displaySecondary.textContent = "";
        return;
    }
    
    display1.value = display1.value.slice(0, -1);
    
    // Animation
    display1.style.transform = "translateX(-5px)";
    setTimeout(() => {
        display1.style.transform = "translateX(0)";
    }, 100);
}

// ===== SQUARE ROOT =====
function sqrt() {
    try {
        if (display1.value === "" || display1.value === "Error") {
            display1.value = "Error";
            displaySecondary.textContent = "Enter a number first";
            shakeAnimation();
            return;
        }
        
        const value = eval(display1.value);
        
        if (value < 0) {
            display1.value = "Error";
            displaySecondary.textContent = "Cannot calculate √ of negative";
            shakeAnimation();
            return;
        }
        
        displaySecondary.textContent = `√(${display1.value})`;
        display1.value = Math.sqrt(value).toFixed(8).replace(/\.?0+$/, '');
        
        // Success animation
        successAnimation();
    } catch (error) {
        display1.value = "Error";
        displaySecondary.textContent = "Invalid expression";
        shakeAnimation();
    }
}

// ===== CALCULATE =====
function calculate() {
    const text = display1.value;
    const operators = "+-*/.%";

    // Check if display is empty
    if (text === "") {
        shakeAnimation();
        return;
    }

    // Check if starts or ends with operator
    if (operators.includes(text[0]) || operators.includes(text[text.length - 1])) {
        display1.value = "Error";
        displaySecondary.textContent = "Invalid expression";
        shakeAnimation();
        return;
    }

    // Check for consecutive operators
    let errorFound = false;
    for (let i = 0; i < text.length - 1; i++) {
        if (operators.includes(text[i]) && operators.includes(text[i + 1])) {
            errorFound = true;
            break;
        }
    }

    if (errorFound) {
        display1.value = "Error";
        displaySecondary.textContent = "Invalid operators";
        shakeAnimation();
        return;
    }

    // Calculate result
    try {
        displaySecondary.textContent = text + " =";
        const result = eval(text);
        
        // Format result
        if (Number.isInteger(result)) {
            display1.value = result;
        } else {
            display1.value = parseFloat(result.toFixed(8));
        }
        
        // Success animation
        successAnimation();
    } catch (error) {
        display1.value = "Error";
        displaySecondary.textContent = "Invalid calculation";
        shakeAnimation();
    }
}

// ===== THEME TOGGLE =====
function toggleTheme() {
    const body = document.body;
    const themeIcon = themeBtn.querySelector('i');
    
    if (currentTheme === 'dark') {
        body.classList.add('light-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        currentTheme = 'light';
    } else {
        body.classList.remove('light-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        currentTheme = 'dark';
    }
}

// ===== ANIMATIONS =====
function shakeAnimation() {
    calculator.style.animation = 'shake 0.5s';
    setTimeout(() => {
        calculator.style.animation = '';
    }, 500);
}

function successAnimation() {
    display1.style.animation = 'success-pulse 0.5s';
    setTimeout(() => {
        display1.style.animation = '';
    }, 500);
}

// ===== EVENT LISTENERS =====

// Clear button
clearBtn.addEventListener('click', cleardisplay);

// Delete button
delBtn.addEventListener('click', delchar);

// Equals button
equalsBtn.addEventListener('click', calculate);

// Square root button
sqrtBtn.addEventListener('click', sqrt);

// Theme toggle button
themeBtn.addEventListener('click', toggleTheme);

// Number and operator buttons
document.querySelectorAll('.btn[data-value]').forEach(button => {
    button.addEventListener('click', function() {
        press(this.getAttribute('data-value'));
    });
});

// ===== KEYBOARD SUPPORT =====
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    // Numbers and operators
    if (/[0-9+\-*/.%]/.test(key)) {
        press(key);
    }
    
    // Enter key for calculate
    if (key === 'Enter') {
        event.preventDefault();
        calculate();
    }
    
    // Backspace for delete
    if (key === 'Backspace') {
        event.preventDefault();
        delchar();
    }
    
    // Escape for clear
    if (key === 'Escape') {
        cleardisplay();
    }
});

// ===== BUTTON RIPPLE EFFECT =====
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            left: ${x}px;
            top: ${y}px;
            animation: ripple-effect 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ===== ADD ANIMATIONS TO CSS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
    
    @keyframes success-pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); color: #38ef7d; }
    }
    
    @keyframes ripple-effect {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== WELCOME MESSAGE =====
window.addEventListener('load', () => {
    setTimeout(() => {
        displaySecondary.textContent = "Welcome! Start calculating";
        setTimeout(() => {
            displaySecondary.textContent = "";
        }, 2000);
    }, 500);
});

console.log("🎨 Modern Calculator Ready!");
console.log("⌨️ Keyboard: Numbers, +, -, *, /, Enter(=), Backspace(DEL), Esc(AC)");