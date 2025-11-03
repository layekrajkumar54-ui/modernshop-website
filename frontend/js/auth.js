// Authentication state management
let currentUser = JSON.parse(localStorage.getItem('user')) || null;
let authToken = localStorage.getItem('token') || null;

// Update UI based on auth state
function updateAuthUI() {
    const loginLink = document.getElementById('login-link');
    const profileLink = document.getElementById('profile-link');
    const logoutBtn = document.getElementById('logout-btn');
    
    if (currentUser && authToken) {
        if (loginLink) loginLink.style.display = 'none';
        if (profileLink) {
            profileLink.style.display = 'inline';
            profileLink.textContent = currentUser.name;
        }
        if (logoutBtn) logoutBtn.style.display = 'inline';
    } else {
        if (loginLink) loginLink.style.display = 'inline';
        if (profileLink) profileLink.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
}

// Login function with proper validation
async function login(email, password) {
    try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Email validation
        if (!email || !email.includes('@') || !email.includes('.')) {
            throw new Error('❌ Invalid email format. Please enter a valid Gmail address (e.g., user@gmail.com)');
        }
        
        // Password validation
        if (!password || password.length < 6) {
            throw new Error('❌ Invalid password. Password must be at least 6 characters long');
        }
        
        // Demo credentials for easy testing
        const validCredentials = [
            { email: 'demo@gmail.com', password: '123456' },
            { email: 'user@gmail.com', password: 'password' },
            { email: 'test@gmail.com', password: 'test123' }
        ];
        
        // Check if credentials match demo accounts
        const validUser = validCredentials.find(cred => 
            cred.email.toLowerCase() === email.toLowerCase() && cred.password === password
        );
        
        if (!validUser) {
            throw new Error('❌ Invalid email or password. Please try:\n📧 demo@gmail.com / 123456\n📧 user@gmail.com / password\n📧 test@gmail.com / test123');
        }
        
        // Create user data for valid login
        const userData = {
            id: Date.now(),
            name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
            email: email,
            joinDate: new Date().toISOString()
        };
        
        // Store user data and token
        currentUser = userData;
        authToken = 'mock-token-' + Date.now();
        localStorage.setItem('user', JSON.stringify(currentUser));
        localStorage.setItem('token', authToken);
        
        updateAuthUI();
        showToast('✅ Login successful! Welcome back!');
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
        return { user: userData, token: authToken };
    } catch (error) {
        console.error('Login error:', error);
        showToast(error.message, 'error');
        throw error;
    }
}

// Register function with proper validation
async function register(name, email, password) {
    try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Name validation
        if (!name || name.trim().length < 2) {
            throw new Error('❌ Invalid name. Name must be at least 2 characters long');
        }
        
        // Email validation
        if (!email || !email.includes('@') || !email.includes('.')) {
            throw new Error('❌ Invalid email format. Please enter a valid Gmail address (e.g., yourname@gmail.com)');
        }
        
        // Password validation
        if (!password || password.length < 6) {
            throw new Error('❌ Invalid password. Password must be at least 6 characters long');
        }
        
        // Check if email already exists (mock check)
        const existingEmails = ['admin@gmail.com', 'taken@gmail.com'];
        if (existingEmails.includes(email.toLowerCase())) {
            throw new Error('❌ Email already exists. Please use a different email address or try logging in');
        }
        
        // Create user data
        const userData = {
            id: Date.now(),
            name: name.trim(),
            email: email.toLowerCase(),
            joinDate: new Date().toISOString()
        };
        
        // Store user data and token
        currentUser = userData;
        authToken = 'mock-token-' + Date.now();
        localStorage.setItem('user', JSON.stringify(currentUser));
        localStorage.setItem('token', authToken);
        
        updateAuthUI();
        showToast('✅ Registration successful! Welcome to ModernShop!');
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
        return { user: userData, token: authToken };
    } catch (error) {
        console.error('Registration error:', error);
        showToast(error.message, 'error');
        throw error;
    }
}

// Logout function
function logout() {
    currentUser = null;
    authToken = null;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    
    updateAuthUI();
    showToast('Logged out successfully');
    
    // Redirect to home page
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Get auth headers for API requests
function getAuthHeaders() {
    const headers = {
        'Content-Type': 'application/json'
    };
    
    if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }
    
    return headers;
}

// Check if user is authenticated
function isAuthenticated() {
    return currentUser && authToken;
}

// Require authentication (redirect to login if not authenticated)
function requireAuth() {
    if (!isAuthenticated()) {
        showToast('Please login to continue', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
        return false;
    }
    return true;
}

// Make authenticated API request
async function authenticatedFetch(url, options = {}) {
    const headers = getAuthHeaders();
    
    const response = await fetch(url, {
        ...options,
        headers: {
            ...headers,
            ...options.headers
        }
    });
    
    // Handle token expiration
    if (response.status === 401) {
        logout();
        throw new Error('Session expired. Please login again.');
    }
    
    return response;
}

// Initialize auth state on page load
document.addEventListener('DOMContentLoaded', function() {
    updateAuthUI();
    
    // Add logout event listener
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
});

// Make functions globally accessible
window.login = login;
window.register = register;
window.logout = logout;
window.isAuthenticated = isAuthenticated;
window.requireAuth = requireAuth;
window.authenticatedFetch = authenticatedFetch;
window.getCurrentUser = () => currentUser;
window.getAuthToken = () => authToken;

// Export functions for use in other files
window.authModule = {
    login,
    register,
    logout,
    isAuthenticated,
    requireAuth,
    authenticatedFetch,
    getCurrentUser: () => currentUser,
    getAuthToken: () => authToken
};