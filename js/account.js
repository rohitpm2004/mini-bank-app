/**
 * account.js
 * Responsibilities:
 * - Handle Local Storage for users
 * - Create account (register)
 * - Authenticate account (login)
 * - Generate account ID
 * - Store/retrieve active session
 */

// Load the current active session on boot
let currentAccount = loadSession();

/**
 * Retrieves all registered users from local storage
 * @returns {Array} Array of user objects
 */
function getUsers() {
    const usersJson = localStorage.getItem('miniBankUsers');
    return usersJson ? JSON.parse(usersJson) : [];
}

/**
 * Saves the users array to local storage
 * @param {Array} users 
 */
function saveUsers(users) {
    localStorage.setItem('miniBankUsers', JSON.stringify(users));
}

/**
 * Generates a random account ID in the format ACC-XXXX
 * @returns {string} Account ID
 */
function generateAccountId() {
    const randomNum = Math.floor(1000 + Math.random() * 9000); // 4 digit number
    return `ACC-${randomNum}`;
}

/**
 * Registers a new user
 * @returns {object} { success: boolean, message: string }
 */
function registerUser(name, username, email, password) {
    const users = getUsers();
    
    // Check if email or username already exists
    const emailExists = users.find(u => u.email === email);
    if (emailExists) return { success: false, message: 'Email already registered.' };
    
    const usernameExists = users.find(u => u.username === username);
    if (usernameExists) return { success: false, message: 'Username already taken.' };

    const newUser = {
        accountId: generateAccountId(),
        name: name,
        username: username,
        email: email,
        password: password, // In a real app, passwords MUST be hashed!
        balance: 0,
        transactions: []
    };

    users.push(newUser);
    saveUsers(users);

    return { success: true, message: 'Registration successful.' };
}

/**
 * Authenticates a user and starts a session
 * @returns {object} { success: boolean, message: string }
 */
function loginUser(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentAccount = user;
        localStorage.setItem('miniBankSession', JSON.stringify(user));
        return { success: true, message: 'Login successful.' };
    } else {
        return { success: false, message: 'Invalid email or password.' };
    }
}

/**
 * Loads the active session from local storage
 * @returns {object|null}
 */
function loadSession() {
    const sessionJson = localStorage.getItem('miniBankSession');
    return sessionJson ? JSON.parse(sessionJson) : null;
}

/**
 * Gets the current active account
 * @returns {object|null} The current account or null if none exists
 */
function getAccount() {
    return currentAccount;
}

/**
 * Saves updates to the current account back to local storage
 */
function saveCurrentAccount() {
    if (!currentAccount) return;

    // Save to active session
    localStorage.setItem('miniBankSession', JSON.stringify(currentAccount));

    // Update in the main users array
    const users = getUsers();
    const index = users.findIndex(u => u.accountId === currentAccount.accountId);
    if (index !== -1) {
        users[index] = currentAccount;
        saveUsers(users);
    }
}

/**
 * Logs out the current user
 */
function logoutUser() {
    currentAccount = null;
    localStorage.removeItem('miniBankSession');
}
