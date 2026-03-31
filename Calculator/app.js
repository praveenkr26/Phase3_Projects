class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                computation = prev / current;
                break;
            case '%':
                computation = prev % current;
                break;
            default:
                return;
        }

        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.formatNumber(this.currentOperand);
        if (this.operation != null) {
            this.previousOperandElement.innerText = 
                `${this.formatNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }

    formatNumber(number) {
        if (number === '') return '';
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }

        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    getPercent() {
        if (this.currentOperand === '') return;
        const current = parseFloat(this.currentOperand);
        const percentage = current / 100;
        this.currentOperand = percentage;
        this.updateDisplay();
    }
}

// Sound Effects System
const soundSynth = new Tone.Synth({
    oscillator: { type: 'sine' },
    envelope: {
        attack: 0.005,
        decay: 0.1,
        sustain: 0,
        release: 0.1
    }
}).toDestination();

soundSynth.volume.value = -15;

// Sound effects for different button types
function playNumberSound() {
    // Short beep for numbers - Middle C
    soundSynth.triggerAttackRelease('C4', '0.1');
}

function playOperatorSound() {
    // Slightly different beep for operators - E4
    soundSynth.triggerAttackRelease('E4', '0.12');
}

function playEqualsSound() {
    // Higher pitched success sound - G4
    const now = Tone.now();
    soundSynth.triggerAttackRelease('G4', '0.08', now);
    soundSynth.triggerAttackRelease('D5', '0.08', now + 0.1);
}

function playDeleteSound() {
    // Lower beep for delete - A3
    soundSynth.triggerAttackRelease('A3', '0.1');
}

function playClearSound() {
    // Extended clear sound
    const now = Tone.now();
    soundSynth.triggerAttackRelease('G3', '0.1', now);
    soundSynth.triggerAttackRelease('C3', '0.12', now + 0.08);
}

// Initialize calculator
const previousOperandElement = document.querySelector('.previous-operand');
const currentOperandElement = document.querySelector('.current-operand');

const calculator = new Calculator(previousOperandElement, currentOperandElement);

// Add event listeners to number buttons
document.querySelectorAll('.number-btn').forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.dataset.number);
        playNumberSound();
        animateButton(button);
    });
});

// Add event listeners to operator buttons
document.querySelectorAll('.operator-btn').forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.dataset.operator);
        playOperatorSound();
        animateButton(button);
    });
});

// Add event listeners to function buttons
document.querySelectorAll('.function-btn').forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        
        if (action === 'clear') {
            calculator.clear();
            playClearSound();
        } else if (action === 'delete') {
            calculator.delete();
            playDeleteSound();
        } else if (action === 'percent') {
            calculator.getPercent();
            playOperatorSound();
        }
        
        animateButton(button);
    });
});

// Add event listener to equals button
document.querySelector('.equals-btn').addEventListener('click', () => {
    calculator.compute();
    playEqualsSound();
    animateButton(document.querySelector('.equals-btn'));
});

// Button animation function
function animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 100);
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        calculator.appendNumber(e.key);
        playNumberSound();
    }
    if (e.key === '.') {
        calculator.appendNumber(e.key);
        playNumberSound();
    }
    if (e.key === '+' || e.key === '-') {
        calculator.chooseOperation(e.key);
        playOperatorSound();
    }
    if (e.key === '*') {
        calculator.chooseOperation('×');
        playOperatorSound();
    }
    if (e.key === '/') {
        e.preventDefault();
        calculator.chooseOperation('÷');
        playOperatorSound();
    }
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculator.compute();
        playEqualsSound();
    }
    if (e.key === 'Backspace') {
        e.preventDefault();
        calculator.delete();
        playDeleteSound();
    }
    if (e.key === 'Escape') {
        calculator.clear();
        playClearSound();
    }
});