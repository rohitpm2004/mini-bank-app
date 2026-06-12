/**
 * ui.js
 * Responsibilities:
 * - Update dashboard
 * - Update balance
 * - Update summary
 * - Render transaction history
 * - Show validation messages
 */

// UI Elements
const signupPage = document.getElementById('signup-page');
const loginPage = document.getElementById('login-page');
const dashboard = document.getElementById('dashboard');

// Display Elements
const displayAccountId = document.getElementById('display-account-id');
const displayName = document.getElementById('display-name');
const displayEmail = document.getElementById('display-email');
const displayBalance = document.getElementById('display-balance');

// Summary Elements
const summaryTotalDeposited = document.getElementById('summary-total-deposited');
const summaryTotalWithdrawn = document.getElementById('summary-total-withdrawn');
const summaryCurrentBalance = document.getElementById('summary-current-balance');

// Transaction List
const transactionsList = document.getElementById('transactions-list');

/**
 * Toggles visibility between Auth Pages and Dashboard
 * @param {string} view - 'signup', 'login', or 'dashboard'
 */
function showView(view) {
    // Hide all
    signupPage.classList.remove('active');
    signupPage.classList.add('hidden');
    loginPage.classList.remove('active');
    loginPage.classList.add('hidden');
    dashboard.classList.remove('active');
    dashboard.classList.add('hidden');

    // Show requested
    if (view === 'dashboard') {
        dashboard.classList.remove('hidden');
        dashboard.classList.add('active');
    } else if (view === 'login') {
        loginPage.classList.remove('hidden');
        loginPage.classList.add('active');
    } else {
        signupPage.classList.remove('hidden');
        signupPage.classList.add('active');
    }
}

/**
 * Shows an error message in a specified element
 * @param {string} elementId - ID of the error container
 * @param {string} message - The error message
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
}

/**
 * Clears all error messages
 */
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => el.textContent = '');
}

/**
 * Formats a number to currency string (₹)
 * @param {number} amount 
 * @returns {string} Formatted currency
 */
function formatCurrency(amount) {
    return `₹${amount.toFixed(2)}`;
}

/**
 * Updates the dashboard header and balance
 */
function updateDashboardUI() {
    const account = getAccount();
    if (!account) return;

    displayAccountId.textContent = account.accountId;
    displayName.textContent = account.name;
    displayEmail.textContent = account.email;
    displayBalance.textContent = formatCurrency(account.balance);
    
    updateSummaryUI();
    renderTransactions();
}

/**
 * Updates the summary section (total deposited, withdrawn, balance)
 */
function updateSummaryUI() {
    const account = getAccount();
    if (!account) return;

    const summary = calculateSummary();
    
    // Initial deposit isn't in the transactions array yet as per spec we just set balance
    // Wait, let's treat the initial deposit as the first deposit transaction for cleaner history.
    // We will ensure main.js adds it as a transaction upon creation.
    
    summaryTotalDeposited.textContent = formatCurrency(summary.totalDeposited);
    summaryTotalWithdrawn.textContent = formatCurrency(summary.totalWithdrawn);
    summaryCurrentBalance.textContent = formatCurrency(account.balance);
}

/**
 * Renders the transaction history list dynamically
 */
function renderTransactions() {
    const account = getAccount();
    if (!account) return;

    // Clear current list
    transactionsList.innerHTML = '';

    if (account.transactions.length === 0) {
        transactionsList.innerHTML = '<div class="empty-state">No transactions yet.</div>';
        return;
    }

    // Render each transaction (newest top, meaning we prepend or loop in reverse)
    // The instructions say "Newest transaction should appear at the top" and "Use prepend()"
    account.transactions.forEach(transaction => {
        // Create transaction item div
        const item = document.createElement('div');
        item.classList.add('transaction-item');

        // Create transaction info container
        const infoDiv = document.createElement('div');
        infoDiv.classList.add('transaction-info');

        // Type span
        const typeSpan = document.createElement('span');
        typeSpan.classList.add('transaction-type', transaction.type.toLowerCase());
        typeSpan.textContent = transaction.type;

        // Date span
        const dateSpan = document.createElement('span');
        dateSpan.classList.add('transaction-date');
        dateSpan.textContent = transaction.date;

        // Append to info container
        infoDiv.appendChild(typeSpan);
        infoDiv.appendChild(dateSpan);

        // Create amount span
        const amountSpan = document.createElement('span');
        amountSpan.classList.add('transaction-amount', transaction.type.toLowerCase());
        amountSpan.textContent = formatCurrency(transaction.amount);

        // Append everything to main item
        item.appendChild(infoDiv);
        item.appendChild(amountSpan);

        // Prepend to list so newest is on top
        transactionsList.prepend(item);
    });
}

/**
 * Clears form inputs
 * @param {string} formId 
 */
function clearForm(formId) {
    document.getElementById(formId).reset();
}
