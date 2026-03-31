// Get all input elements
const billAmountInput = document.getElementById('billAmount');
const tipPercentageInput = document.getElementById('tipPercentage');
const numberOfPeopleInput = document.getElementById('numberOfPeople');
const calculateBtn = document.getElementById('calculateBtn');
const tipBtns = document.querySelectorAll('.tip-btn');

// Get all result elements
const tipPerPersonDisplay = document.getElementById('tipPerPerson');
const totalPerPersonDisplay = document.getElementById('totalPerPerson');
const totalBillDisplay = document.getElementById('totalBill');
const totalTipDisplay = document.getElementById('totalTip');

// Event listeners for tip percentage buttons
tipBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all buttons
        tipBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Set the input value
        tipPercentageInput.value = this.dataset.tip;
        
        // Trigger calculation
        calculateTip();
    });
});

// Event listeners for inputs - calculate on change
billAmountInput.addEventListener('input', calculateTip);
tipPercentageInput.addEventListener('input', function() {
    // Remove active class when typing custom value
    tipBtns.forEach(b => b.classList.remove('active'));
    calculateTip();
});
numberOfPeopleInput.addEventListener('input', calculateTip);

// Calculate button click
calculateBtn.addEventListener('click', calculateTip);

// Main calculation function
function calculateTip() {
    // Get values from inputs
    const billAmount = parseFloat(billAmountInput.value) || 0;
    const tipPercentage = parseFloat(tipPercentageInput.value) || 0;
    const numberOfPeople = parseInt(numberOfPeopleInput.value) || 1;

    // Validation
    if (billAmount < 0 || tipPercentage < 0 || numberOfPeople < 1) {
        alert('Please enter valid values');
        return;
    }

    // Calculations
    const totalTip = (billAmount * tipPercentage) / 100;
    const totalAmount = billAmount + totalTip;
    const tipPerPerson = totalTip / numberOfPeople;
    const totalPerPerson = totalAmount / numberOfPeople;

    // Update display with animation
    updateDisplay(tipPerPerson, totalPerPerson, totalAmount, totalTip);
}

// Function to update the display
function updateDisplay(tipPerPerson, totalPerPerson, totalAmount, totalTip) {
    // Add animation class
    const resultCards = document.querySelectorAll('.result-card');
    resultCards.forEach(card => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = 'resultPop 0.5s ease-out';
        }, 10);
    });

    // Update values with formatting
    tipPerPersonDisplay.textContent = '$' + tipPerPerson.toFixed(2);
    totalPerPersonDisplay.textContent = '$' + totalPerPerson.toFixed(2);
    totalBillDisplay.textContent = '$' + totalAmount.toFixed(2);
    totalTipDisplay.textContent = '$' + totalTip.toFixed(2);
}

// Allow Enter key to calculate
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculateTip();
    }
});

// Set default values for better UX
window.addEventListener('load', function() {
    numberOfPeopleInput.value = 1;
});
