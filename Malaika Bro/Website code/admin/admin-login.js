// ===== ELITE BAZAAR ADMIN LOGIN - LUXURY FUNCTIONALITY =====

document.addEventListener('DOMContentLoaded', function() {
    initializeLoginSystem();
});

function initializeLoginSystem() {
    initializePasswordToggle();
    initializeLoginForm();
    initializeInputEffects();
}

// Password Toggle Functionality
function initializePasswordToggle() {
    const passwordToggle = document.querySelector('.password-toggle');
    const passwordInput = document.getElementById('adminPassword');
    
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener('click', function() {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            
            // Smooth icon transition
            this.style.transform = 'translateY(-50%) scale(0.8)';
            setTimeout(() => {
                this.textContent = isPassword ? '🔒' : '👁️';
                this.style.transform = 'translateY(-50%) scale(1)';
            }, 150);
        });
    }
}

// Login Form Handling
function initializeLoginForm() {
    const loginForm = document.getElementById('adminLoginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAdminLogin();
        });
    }
}

// Input Focus Effects
function initializeInputEffects() {
    const inputs = document.querySelectorAll('.luxury-input');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
}

// Main Login Function
function handleAdminLogin() {
    const email = document.getElementById('adminEmail').value.trim();
    const password = document.getElementById('adminPassword').value;
    const loginBtn = document.querySelector('.luxury-btn');
    const btnText = loginBtn.querySelector('.btn-text');
    const btnLoader = loginBtn.querySelector('.btn-loader');

    // Validation
    if (!validateLoginInputs(email, password)) {
        return;
    }

    // Show loading state
    showLoadingState(loginBtn, btnText, btnLoader);

    // Simulate login process
    setTimeout(() => {
        if (authenticateAdmin(email, password)) {
            handleLoginSuccess();
        } else {
            handleLoginError(loginBtn, btnText, btnLoader);
        }
    }, 2000);
}

// Input Validation
function validateLoginInputs(email, password) {
    if (!email || !password) {
        showElegantAlert('⚠️ Authentication Required', 'Please fill in all security fields.', 'warning');
        return false;
    }

    if (!isValidEmail(email)) {
        showElegantAlert('📧 Invalid Email Format', 'Please enter a valid administrator email address.', 'error');
        return false;
    }

    if (!isValidPassword(password)) {
        showElegantAlert('🔑 Security Key Strength', 'Security key must be at least 8 characters long.', 'warning');
        return false;
    }

    return true;
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Password Validation
function isValidPassword(password) {
    return password.length >= 8;
}

// Authentication Logic
function authenticateAdmin(email, password) {
    // Demo authentication - In real scenario, this would be an API call
    return email.includes('@elitebazaar.com') && password.length >= 8;
}

// Loading State
function showLoadingState(loginBtn, btnText, btnLoader) {
    loginBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';
    loginBtn.style.opacity = '0.8';
}

// Reset Loading State
function resetLoadingState(loginBtn, btnText, btnLoader) {
    loginBtn.disabled = false;
    btnText.style.display = 'inline';
    btnLoader.style.display = 'none';
    loginBtn.style.opacity = '1';
}

// Success Handler
function handleLoginSuccess() {
    showElegantAlert('🎉 Access Granted', 'Welcome to Elite Bazaar Admin Dashboard!', 'success');
    
    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'admin-dashboard.html';
    }, 1500);
}

// Error Handler
function handleLoginError(loginBtn, btnText, btnLoader) {
    resetLoadingState(loginBtn, btnText, btnLoader);
    showElegantAlert('🔐 Access Denied', 'Invalid administrator credentials. Please verify your email and security key.', 'error');
}

// Elegant Alert System
function showElegantAlert(title, message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.luxury-alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    const alert = document.createElement('div');
    alert.className = `luxury-alert luxury-alert-${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };

    alert.innerHTML = `
        <div class="alert-icon">${icons[type]}</div>
        <div class="alert-content">
            <div class="alert-title">${title}</div>
            <div class="alert-message">${message}</div>
        </div>
        <button class="alert-close">&times;</button>
    `;

    // Add styles if not already added
    if (!document.querySelector('#luxury-alert-styles')) {
        const styles = `
            .luxury-alert {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                border-left: 4px solid var(--primary-gold);
                border-radius: 12px;
                padding: 20px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                display: flex;
                align-items: center;
                gap: 15px;
                max-width: 400px;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                z-index: 10000;
            }
            .luxury-alert.show {
                transform: translateX(0);
            }
            .luxury-alert-success {
                border-left-color: #27ae60;
            }
            .luxury-alert-error {
                border-left-color: #e74c3c;
            }
            .luxury-alert-warning {
                border-left-color: #f39c12;
            }
            .alert-icon {
                font-size: 20px;
            }
            .alert-content {
                flex: 1;
            }
            .alert-title {
                font-weight: 600;
                margin-bottom: 5px;
                color: #2C2C2C;
            }
            .alert-message {
                color: #666666;
                font-size: 14px;
            }
            .alert-close {
                background: none;
                border: none;
                font-size: 18px;
                cursor: pointer;
                color: #666666;
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.id = 'luxury-alert-styles';
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }

    document.body.appendChild(alert);

    // Show animation
    setTimeout(() => alert.classList.add('show'), 100);

    // Auto remove
    setTimeout(() => {
        removeAlert(alert);
    }, 5000);

    // Close button
    alert.querySelector('.alert-close').addEventListener('click', () => {
        removeAlert(alert);
    });
}

function removeAlert(alert) {
    alert.classList.remove('show');
    setTimeout(() => {
        if (alert.parentNode) {
            alert.parentNode.removeChild(alert);
        }
    }, 300);
}

// Console welcome message
console.log('🎯 Elite Bazaar Admin Login System Initialized');
console.log('✨ Luxury authentication ready');
console.log('🛡️ Security protocols engaged');