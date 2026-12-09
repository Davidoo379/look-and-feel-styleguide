// Select first email input
const emailInput = document.querySelector('input[type="email"]');

// Set Custom Validity
emailInput.addEventListener('invalid', () => {
    emailInput.setCustomValidity("Sorry, but we really need to send ads to your email UwU");
    console.log("HELLO")
});