/**
 * main.js
 * Responsibilities:
 * - Connect all modules
 * - Add event listeners
 * - Initialize application
 */

document.addEventListener('DOMContentLoaded', () => {
    // Select forms and toggles
    const signupForm = document.getElementById('signup-form');
    const loginForm = document.getElementById('login-form');
    const goToLoginBtn = document.getElementById('go-to-login');
    const goToSignupBtn = document.getElementById('go-to-signup');
    
    // Select Dashboard buttons
    const depositBtn = document.getElementById('deposit-btn');
    const withdrawBtn = document.getElementById('withdraw-btn');
    const closeAccountBtn = document.getElementById('close-account-btn'); // Functioning as Logout

    // Check if user is already logged in (Session persistence)
    if (getAccount()) {
        updateDashboardUI();
        showView('dashboard');
    }

    // Toggle Views
    goToLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        clearErrors();
        showView('login');
    });

    goToSignupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        clearErrors();
        showView('signup');
    });

    // Sign Up Event
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrors();

        // Get values
        const nameInput = document.getElementById('signupName').value.trim();
        const usernameInput = document.getElementById('signupUsername').value.trim();
        const emailInput = document.getElementById('signupEmail').value.trim();
        const passwordInput = document.getElementById('signupPassword').value;
        const confirmInput = document.getElementById('signupConfirmPassword').value;

        // Validations
        let isValid = true;

        if (nameInput === '') {
            showError('signup-name-error', 'Name cannot be empty.');
            isValid = false;
        }

        if (usernameInput === '') {
            showError('signup-username-error', 'Username cannot be empty.');
            isValid = false;
        }

        if (emailInput === '') {
            showError('signup-email-error', 'Email cannot be empty.');
            isValid = false;
        } else if (!emailInput.includes('@')) {
            showError('signup-email-error', 'Email must contain "@".');
            isValid = false;
        }

        if (passwordInput.length < 6) {
            showError('signup-password-error', 'Password must be at least 6 characters.');
            isValid = false;
        }

        if (passwordInput !== confirmInput) {
            showError('signup-confirm-error', 'Passwords do not match.');
            isValid = false;
        }

        if (!isValid) return;

        // Proceed to create account
        const result = registerUser(nameInput, usernameInput, emailInput, passwordInput);

        if (result.success) {
            alert('Registration successful! Please log in.');
            clearForm('signup-form');
            showView('login');
        } else {
            // Usually the email or username exists
            showError('signup-email-error', result.message);
        }
    });

    // Login Event
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrors();

        const emailInput = document.getElementById('loginEmail').value.trim();
        const passwordInput = document.getElementById('loginPassword').value;

        if (emailInput === '' || passwordInput === '') {
            showError('login-email-error', 'Please enter email and password.');
            return;
        }

        const result = loginUser(emailInput, passwordInput);

        if (result.success) {
            updateDashboardUI();
            showView('dashboard');
            clearForm('login-form');
        } else {
            showError('login-password-error', result.message);
        }
    });

    // Deposit Event
    depositBtn.addEventListener('click', () => {
        clearErrors();
        
        const depositInput = document.getElementById('deposit-amount');
        const amount = parseFloat(depositInput.value);

        if (isNaN(amount) || amount <= 0) {
            showError('action-deposit-error', 'Amount must be greater than 0.');
            return;
        }

        if (depositMoney(amount)) {
            updateDashboardUI();
            depositInput.value = '';
        }
    });

    // Withdraw Event
    withdrawBtn.addEventListener('click', () => {
        clearErrors();
        
        const withdrawInput = document.getElementById('withdraw-amount');
        const amount = parseFloat(withdrawInput.value);

        if (isNaN(amount) || amount <= 0) {
            showError('action-withdraw-error', 'Amount must be greater than 0.');
            return;
        }

        const result = withdrawMoney(amount);

        if (!result.success) {
            showError('action-withdraw-error', result.message);
        } else {
            updateDashboardUI();
            withdrawInput.value = '';
        }
    });

    // Close Account / Logout Event
    closeAccountBtn.addEventListener('click', () => {
        // Change text/meaning to "Log Out"
        if (confirm('Are you sure you want to log out?')) {
            logoutUser();
            showView('login');
            clearErrors();
        }
    });
    
    // Quick rename of the "Close Account" button text
    closeAccountBtn.textContent = 'Log Out';
});