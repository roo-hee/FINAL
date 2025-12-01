// ===== ELITE BAZAAR 404 ERROR PAGE - ULTRA LUXURY FUNCTIONALITY =====

class EliteError404 {
    constructor() {
        this.init();
    }

    init() {
        this.initializePageData();
        this.initializeAnimations();
        this.initializeSearch();
        this.initializeModals();
        this.initializeTechnicalDetails();
        this.bindKeyboardShortcuts();
        this.initializeErrorTracking();
    }

    // Initialize page data
    initializePageData() {
        // Set current timestamp
        const timestamp = new Date().toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        document.getElementById('errorTimestamp').textContent = timestamp;

        // Set current path
        const path = window.location.pathname;
        document.getElementById('errorPath').textContent = path || '/unknown';

        // Set request ID (generate random)
        const requestId = `EB-404-${new Date().getFullYear()}-${this.generateRandomId()}`;
        document.getElementById('requestId').textContent = requestId;

        // Set user agent
        const userAgent = navigator.userAgent;
        document.getElementById('userAgent').textContent = userAgent.substring(0, 50) + '...';

        // Detect browser
        const browserInfo = this.detectBrowser();
        document.getElementById('browserInfo').textContent = browserInfo;

        // Set error URL in report form
        document.getElementById('errorUrl').value = window.location.href;
    }

    // Generate random ID
    generateRandomId() {
        return Math.floor(10000 + Math.random() * 90000);
    }

    // Detect browser
    detectBrowser() {
        const ua = navigator.userAgent;
        if (ua.includes('Chrome')) return 'Google Chrome';
        if (ua.includes('Firefox')) return 'Mozilla Firefox';
        if (ua.includes('Safari')) return 'Apple Safari';
        if (ua.includes('Edge')) return 'Microsoft Edge';
        return 'Unknown Browser';
    }

    // Initialize animations
    initializeAnimations() {
        // Animate floating elements
        this.animateFloatingElements();
        
        // Animate 404 digits
        this.animateDigits();
        
        // Add hover effects to action cards
        this.initializeCardHoverEffects();
        
        // Initialize scroll animations
        this.initializeScrollAnimations();
    }

    // Animate floating elements
    animateFloatingElements() {
        const elements = document.querySelectorAll('.floating-element');
        elements.forEach((el, index) => {
            // Add random animation delays
            el.style.animationDelay = `${index * 3}s`;
        });
    }

    // Animate 404 digits
    animateDigits() {
        const digits = document.querySelectorAll('.digit');
        digits.forEach((digit, index) => {
            // Add bounce effect
            setInterval(() => {
                digit.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    digit.style.transform = 'translateY(0)';
                }, 200);
            }, 3000 + (index * 1000));
        });
    }

    // Initialize card hover effects
    initializeCardHoverEffects() {
        const cards = document.querySelectorAll('.action-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-15px) scale(1.02)';
                card.style.boxShadow = '0 30px 60px rgba(0,0,0,0.4)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(-10px) scale(1)';
                card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
            });
        });
    }

    // Initialize scroll animations
    initializeScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.action-card, .search-section, .technical-details').forEach(el => {
            observer.observe(el);
        });
    }

    // Initialize search functionality
    initializeSearch() {
        const searchInput = document.getElementById('errorSearch');
        const searchBtn = document.querySelector('.search-btn');

        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchFromError();
                }
            });
        }

        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                this.searchFromError();
            });
        }
    }

    // Search functionality
    searchFromError() {
        const searchInput = document.getElementById('errorSearch');
        const query = searchInput.value.trim();
        
        if (!query) {
            this.showNotification('Please enter a search term', 'warning');
            return;
        }

        // Show loading state
        searchInput.disabled = true;
        const searchBtn = document.querySelector('.search-btn');
        const originalText = searchBtn.innerHTML;
        searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';

        // Simulate search
        setTimeout(() => {
            searchInput.disabled = false;
            searchBtn.innerHTML = originalText;
            
            // In real implementation, this would redirect to search results
            this.showNotification(`Searching for "${query}"...`, 'info');
            
            // For demo, simulate finding relevant page
            this.suggestRelevantPage(query.toLowerCase());
        }, 1500);
    }

    // Suggest relevant page based on search
    suggestRelevantPage(query) {
        const pages = {
            'dashboard': 'admin-dashboard.html',
            'product': 'admin-products.html',
            'order': 'admin-orders.html',
            'customer': 'admin-users.html',
            'user': 'admin-users.html',
            'setting': 'admin-settings.html',
            'faq': 'admin-faqs.html',
            'login': 'admin-login.html',
            'inventory': 'admin-inventory.html',
            'report': 'admin-sales-report.html'
        };

        for (const [keyword, page] of Object.entries(pages)) {
            if (query.includes(keyword)) {
                this.showNotification(`Found matching page: ${keyword}`, 'success');
                setTimeout(() => {
                    window.location.href = page;
                }, 1000);
                return;
            }
        }

        this.showNotification('No exact matches found. Try searching for: dashboard, products, orders, customers', 'info');
    }

    // Initialize modals
    initializeModals() {
        // Close modals when clicking outside
        const modals = document.querySelectorAll('.luxury-modal');
        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
        });

        // Close modals with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                modals.forEach(modal => {
                    if (modal.style.display === 'flex') {
                        modal.style.display = 'none';
                        document.body.style.overflow = 'auto';
                    }
                });
            }
        });
    }

    // Initialize technical details
    initializeTechnicalDetails() {
        const detailsToggle = document.querySelector('.details-toggle');
        const detailsContent = document.getElementById('techDetails');
        const chevron = detailsToggle.querySelector('.fa-chevron-down');

        detailsToggle.addEventListener('click', () => {
            if (detailsContent.classList.contains('open')) {
                detailsContent.classList.remove('open');
                chevron.style.transform = 'rotate(0deg)';
            } else {
                detailsContent.classList.add('open');
                chevron.style.transform = 'rotate(180deg)';
            }
        });
    }

    // Report error functionality
    reportError() {
        const modal = document.getElementById('reportModal');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Focus on description field
        setTimeout(() => {
            modal.querySelector('textarea').focus();
        }, 300);
    }

    // Close report modal
    closeReportModal() {
        const modal = document.getElementById('reportModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Show help modal
    showHelp() {
        const modal = document.getElementById('helpModal');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Close help modal
    closeHelpModal() {
        const modal = document.getElementById('helpModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Initialize error tracking
    initializeErrorTracking() {
        // Log error to console (in real app, this would send to analytics)
        console.error('404 Error:', {
            path: window.location.pathname,
            referrer: document.referrer,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent
        });

        // Store error in localStorage for debugging
        const errorLog = JSON.parse(localStorage.getItem('elite_errors') || '[]');
        errorLog.push({
            code: 404,
            path: window.location.pathname,
            time: new Date().toISOString()
        });
        localStorage.setItem('elite_errors', JSON.stringify(errorLog.slice(-10))); // Keep last 10 errors
    }

    // Bind keyboard shortcuts
    bindKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Alt + D to go to dashboard
            if (e.altKey && e.key === 'd') {
                e.preventDefault();
                window.location.href = 'admin-dashboard.html';
            }
            
            // Alt + H to show help
            if (e.altKey && e.key === 'h') {
                e.preventDefault();
                this.showHelp();
            }
            
            // Alt + R to report error
            if (e.altKey && e.key === 'r') {
                e.preventDefault();
                this.reportError();
            }
            
            // Alt + S to focus search
            if (e.altKey && e.key === 's') {
                e.preventDefault();
                document.getElementById('errorSearch').focus();
            }
        });
    }

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `error-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-icon">
                ${this.getNotificationIcon(type)}
            </div>
            <div class="notification-message">${message}</div>
            <button class="notification-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Add notification styles if not present
        if (!document.querySelector('#notification-styles')) {
            const styles = `
                .error-notification {
                    position: fixed;
                    top: 30px;
                    right: 30px;
                    background: linear-gradient(135deg, #2d2d2d, #1a1a1a);
                    color: white;
                    padding: 20px 25px;
                    border-radius: 15px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.5);
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    max-width: 400px;
                    z-index: 9998;
                    border-left: 4px solid var(--primary-gold);
                    animation: slideInRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255,255,255,0.1);
                }
                .error-notification.info {
                    border-left-color: var(--info);
                }
                .error-notification.success {
                    border-left-color: var(--success);
                }
                .error-notification.warning {
                    border-left-color: var(--warning);
                }
                .notification-icon {
                    font-size: 20px;
                }
                .notification-message {
                    flex: 1;
                    font-size: 14px;
                    font-weight: 500;
                }
                .notification-close {
                    background: none;
                    border: none;
                    color: rgba(255,255,255,0.7);
                    cursor: pointer;
                    font-size: 14px;
                    padding: 5px;
                    transition: color 0.3s ease;
                }
                .notification-close:hover {
                    color: var(--error-light);
                }
                @keyframes slideInRight {
                    from { transform: translateX(400px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            const styleSheet = document.createElement('style');
            styleSheet.id = 'notification-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideInRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) reverse';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 400);
            }
        }, 5000);
    }

    // Get notification icon based on type
    getNotificationIcon(type) {
        const icons = {
            success: '<i class="fas fa-check-circle" style="color: var(--success);"></i>',
            warning: '<i class="fas fa-exclamation-triangle" style="color: var(--warning);"></i>',
            info: '<i class="fas fa-info-circle" style="color: var(--info);"></i>'
        };
        return icons[type] || icons.info;
    }
}

// ===== GLOBAL FUNCTIONS =====

// Toggle technical details
function toggleTechnicalDetails() {
    const error404 = new EliteError404();
    // This is handled by the class, but keeping for backward compatibility
}

// Search from error page
function searchFromError() {
    const error404 = new EliteError404();
    error404.searchFromError();
}

// Suggest search
function suggestSearch(term) {
    const searchInput = document.getElementById('errorSearch');
    searchInput.value = term;
    searchInput.focus();
}

// Report error
function reportError() {
    const error404 = new EliteError404();
    error404.reportError();
}

// Close report modal
function closeReportModal() {
    const error404 = new EliteError404();
    error404.closeReportModal();
}

// Show help
function showHelp() {
    const error404 = new EliteError404();
    error404.showHelp();
}

// Close help modal
function closeHelpModal() {
    const error404 = new EliteError404();
    error404.closeHelpModal();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const error404 = new EliteError404();
    
    // Handle form submission
    const reportForm = document.getElementById('reportForm');
    if (reportForm) {
        reportForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = this.querySelector('.luxury-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success message
                error404.showNotification('Error report submitted successfully!', 'success');
                closeReportModal();
                
                // Reset form
                reportForm.reset();
            }, 2000);
        });
    }
    
    // Add keyboard shortcuts help
    console.log('%c🎮 404 Page Keyboard Shortcuts:', 'color: #D4AF37; font-size: 16px; font-weight: bold;');
    console.log('%c• Alt + D: Go to Dashboard', 'color: #666;');
    console.log('%c• Alt + H: Show Help', 'color: #666;');
    console.log('%c• Alt + R: Report Error', 'color: #666;');
    console.log('%c• Alt + S: Focus Search', 'color: #666;');
    console.log('%c• Escape: Close Modals', 'color: #666;');
    
    // Welcome message
    console.log('%c🚫 Elite Bazaar 404 Page Initialized', 'color: #D4AF37; font-size: 18px; font-weight: bold;');
    console.log('%c✨ Luxury error experience loaded', 'color: #e74c3c;');
    console.log('%c🔧 Advanced error tracking engaged', 'color: #3498db;');
    
    // Easter egg - console art
    console.log(`
    ╔══════════════════════════════════════╗
    ║         PAGE NOT FOUND!              ║
    ║    But you found this console :)     ║
    ╚══════════════════════════════════════╝
    `);
});