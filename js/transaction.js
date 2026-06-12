/**
 * transaction.js
 * Responsibilities:
 * - Deposit logic
 * - Withdraw logic
 * - Transaction creation
 */

/**
 * Formats a date object to a readable string
 * @returns {string} Formatted date and time
 */
function getCurrentFormattedDate() {
    const now = new Date();
    return now.toLocaleString('en-IN', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

/**
 * Handles depositing money into the current account
 * @param {number} amount - The amount to deposit
 * @returns {boolean} True if successful, false otherwise
 */
function depositMoney(amount) {
    const account = getAccount();
    if (!account) return false;
    if (amount <= 0) return false;

    // Update balance
    account.balance += amount;

    // Create transaction record
    const transaction = {
        type: "Deposit",
        amount: amount,
        date: getCurrentFormattedDate()
    };

    // Push into transactions array
    account.transactions.push(transaction);
    
    // Save state to local storage
    saveCurrentAccount();
    
    return true;
}

/**
 * Handles withdrawing money from the current account
 * @param {number} amount - The amount to withdraw
 * @returns {object} { success: boolean, message: string }
 */
function withdrawMoney(amount) {
    const account = getAccount();
    
    if (!account) {
        return { success: false, message: "No active account." };
    }
    
    if (amount <= 0) {
        return { success: false, message: "Amount must be greater than 0." };
    }
    
    if (amount > account.balance) {
        return { success: false, message: "Insufficient Balance" };
    }

    // Update balance
    account.balance -= amount;

    // Create transaction record
    const transaction = {
        type: "Withdraw",
        amount: amount,
        date: getCurrentFormattedDate()
    };

    // Push into transactions array
    account.transactions.push(transaction);
    
    // Save state to local storage
    saveCurrentAccount();
    
    return { success: true, message: "Withdrawal successful." };
}

/**
 * Calculates summary metrics using array methods
 * @returns {object} { totalDeposited, totalWithdrawn }
 */
function calculateSummary() {
    const account = getAccount();
    if (!account) return { totalDeposited: 0, totalWithdrawn: 0 };

    // Use reduce to calculate total deposits
    const totalDeposited = account.transactions
        .filter(t => t.type === "Deposit")
        .reduce((sum, t) => sum + t.amount, 0);

    // Use reduce to calculate total withdrawals
    const totalWithdrawn = account.transactions
        .filter(t => t.type === "Withdraw")
        .reduce((sum, t) => sum + t.amount, 0);

    return {
        totalDeposited,
        totalWithdrawn
    };
}
