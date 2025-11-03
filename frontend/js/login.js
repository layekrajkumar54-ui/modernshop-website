// Login page functionality

// Tab switching
function showLogin() {
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
    
    // Update tab buttons
    const tabs = document.querySelectorAll('.tab-btn');
    tabs[0].classList.add('active');
    tabs[1].classList.remove('active');
}

function showRegister() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
    
    // Update tab buttons
    const tabs = document.querySelectorAll('.tab-btn');
    tabs[0].classList.remove('active');
    tabs[1].classList.add('active');
}

// Handle login form submission
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    // Clear previous error styling
    document.getElementById('login-email').style.borderColor = '';
    document.getElementById('login-password').style.borderColor = '';
    
    // Show loading state
    const submitBtn = event.target.querySelector('.auth-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '⏳ Logging in...';
    submitBtn.disabled = true;
    
    try {
        await login(email, password);
    } catch (error) {
        // Highlight error fields
        if (error.message.includes('email')) {
            document.getElementById('login-email').style.borderColor = '#ef4444';
        }
        if (error.message.includes('password')) {
            document.getElementById('login-password').style.borderColor = '#ef4444';
        }
        if (error.message.includes('Invalid email or password')) {
            document.getElementById('login-email').style.borderColor = '#ef4444';
            document.getElementById('login-password').style.borderColor = '#ef4444';
        }
    } finally {
        // Reset button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// Handle register form submission
async function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    
    // Clear previous error styling
    document.getElementById('register-name').style.borderColor = '';
    document.getElementById('register-email').style.borderColor = '';
    document.getElementById('register-password').style.borderColor = '';
    
    // Show loading state
    const submitBtn = event.target.querySelector('.auth-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '⏳ Creating account...';
    submitBtn.disabled = true;
    
    try {
        await register(name, email, password);
    } catch (error) {
        // Highlight error fields
        if (error.message.includes('name')) {
            document.getElementById('register-name').style.borderColor = '#ef4444';
        }
        if (error.message.includes('email')) {
            document.getElementById('register-email').style.borderColor = '#ef4444';
        }
        if (error.message.includes('password')) {
            document.getElementById('register-password').style.borderColor = '#ef4444';
        }
    } finally {
        // Reset button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// Make functions globally accessible
window.showLogin = showLogin;
window.showRegister = showRegister;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // If user is already logged in, redirect to home
    if (typeof isAuthenticated === 'function' && isAuthenticated()) {
        showToast('You are already logged in!');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
        return;
    }
    
    // Add demo credentials hint
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        const demoHint = document.createElement('div');
        demoHint.className = 'demo-hint';
        demoHint.innerHTML = `
            <div style="text-align: center; color: #6b7280; font-size: 0.9rem; margin-top: 15px; padding: 15px; background: #f0f9ff; border-radius: 8px; border-left: 4px solid #2563eb;">
                <p style="margin-bottom: 10px;"><strong>💡 Demo Credentials:</strong></p>
                <div style="font-family: monospace; font-size: 0.85rem; line-height: 1.6;">
                    <div>📧 demo@gmail.com / 123456</div>
                    <div>📧 user@gmail.com / password</div>
                    <div>📧 test@gmail.com / test123</div>
                </div>
                <p style="margin-top: 10px; font-size: 0.8rem; color: #ef4444;">❌ Other combinations will show validation errors</p>
            </div>
        `;
        loginForm.appendChild(demoHint);
    }
    
    // Add form event listeners
    const loginFormElement = document.getElementById('login-form-element');
    const registerFormElement = document.getElementById('register-form-element');
    
    if (loginFormElement) {
        loginFormElement.addEventListener('submit', handleLogin);
    }
    
    if (registerFormElement) {
        registerFormElement.addEventListener('submit', handleRegister);
    }
});