// ===== ELITE BAZAAR ADMIN DASHBOARD - LUXURY FUNCTIONALITY =====

class EliteDashboard {
    constructor() {
        this.init();
    }

    init() {
        this.initializeDate();
        this.initializeCharts();
        this.initializeNotifications();
        this.initializeAnimations();
        this.initializeQuickActions();
    }

    // Initialize Current Date
    initializeDate() {
        const dateElement = document.getElementById('currentDate');
        if (dateElement) {
            const now = new Date();
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            };
            dateElement.textContent = now.toLocaleDateString('en-US', options);
        }
    }

    // Initialize Chart Animations
    initializeCharts() {
        const chartBars = document.querySelectorAll('.chart-bar');
        chartBars.forEach((bar, index) => {
            // Animate bars with delay
            setTimeout(() => {
                bar.style.transform = 'scaleY(1)';
            }, index * 100);
        });
    }

    // Initialize Notification System
    initializeNotifications() {
        const notificationBell = document.querySelector('.notification-bell');
        if (notificationBell) {
            notificationBell.addEventListener('click', () => {
                this.showNotifications();
            });
        }
    }

    // Show Notifications
    showNotifications() {
        // In real implementation, this would show actual notifications
        const notifications = [
            { id: 1, message: 'New order #EB-7846 received', time: '2 min ago', type: 'order' },
            { id: 2, message: 'Inventory low for "Luxury Watch"', time: '1 hour ago', type: 'warning' },
            { id: 3, message: 'Weekly sales report ready', time: '3 hours ago', type: 'info' }
        ];

        this.createNotificationPopup(notifications);
    }

    // Create Notification Popup
    createNotificationPopup(notifications) {
        // Remove existing popup
        const existingPopup = document.querySelector('.notification-popup');
        if (existingPopup) {
            existingPopup.remove();
        }

        const popup = document.createElement('div');
        popup.className = 'notification-popup';
        popup.innerHTML = `
            <div class="popup-header">
                <h4>Notifications</h4>
                <span class="popup-close">&times;</span>
            </div>
            <div class="popup-content">
                ${notifications.map(notif => `
                    <div class="notification-item ${notif.type}">
                        <div class="notification-message">${notif.message}</div>
                        <div class="notification-time">${notif.time}</div>
                    </div>
                `).join('')}
            </div>
        `;

        // Add styles
        if (!document.querySelector('#notification-styles')) {
            const styles = `
                .notification-popup {
                    position: fixed;
                    top: 80px;
                    right: 20px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 15px 35px rgba(0,0,0,0.2);
                    width: 320px;
                    z-index: 1001;
                    border: 1px solid rgba(212, 175, 55, 0.2);
                    animation: slideDown 0.3s ease;
                }
                @keyframes slideDown {
                    from { transform: translateY(-20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .popup-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 15px 20px;
                    border-bottom: 1px solid rgba(0,0,0,0.1);
                }
                .popup-header h4 {
                    margin: 0;
                    color: var(--text-dark);
                }
                .popup-close {
                    cursor: pointer;
                    font-size: 18px;
                    color: var(--text-light);
                }
                .popup-content {
                    max-height: 300px;
                    overflow-y: auto;
                }
                .notification-item {
                    padding: 15px 20px;
                    border-bottom: 1px solid rgba(0,0,0,0.05);
                    transition: background 0.3s ease;
                }
                .notification-item:hover {
                    background: rgba(212, 175, 55, 0.05);
                }
                .notification-item:last-child {
                    border-bottom: none;
                }
                .notification-message {
                    font-size: 14px;
                    color: var(--text-dark);
                    margin-bottom: 5px;
                }
                .notification-time {
                    font-size: 12px;
                    color: var(--text-light);
                }
                .notification-item.order {
                    border-left: 3px solid var(--success);
                }
                .notification-item.warning {
                    border-left: 3px solid var(--warning);
                }
                .notification-item.info {
                    border-left: 3px solid #3498db;
                }
            `;
            const styleSheet = document.createElement('style');
            styleSheet.id = 'notification-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }

        document.body.appendChild(popup);

        // Close popup when clicking close button
        popup.querySelector('.popup-close').addEventListener('click', () => {
            popup.remove();
        });

        // Close popup when clicking outside
        document.addEventListener('click', (e) => {
            if (!popup.contains(e.target) && e.target !== document.querySelector('.notification-bell')) {
                popup.remove();
            }
        });
    }

    // Initialize Animations
    initializeAnimations() {
        // Animate stats cards on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        // Observe all stat cards and content cards
        document.querySelectorAll('.stat-card, .content-card, .action-card').forEach(el => {
            observer.observe(el);
        });
    }

    // Initialize Quick Actions
    initializeQuickActions() {
        const actionCards = document.querySelectorAll('.action-card');
        actionCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleQuickAction(card);
            });
        });
    }

    // Handle Quick Actions
    handleQuickAction(card) {
        const actionText = card.querySelector('.action-text').textContent;
        
        // Show loading state
        const originalContent = card.innerHTML;
        card.innerHTML = `
            <div class="action-loading">
                <div class="loading-spinner"></div>
                <div>Loading...</div>
            </div>
        `;

        // Simulate action processing
        setTimeout(() => {
            card.innerHTML = originalContent;
            
            // Show success message based on action
            let message = '';
            switch(actionText) {
                case 'Add New Product':
                    message = 'Redirecting to product management...';
                    setTimeout(() => window.location.href = 'admin-products.html', 1000);
                    break;
                case 'View Orders':
                    message = 'Opening orders dashboard...';
                    setTimeout(() => window.location.href = 'admin-orders.html', 1000);
                    break;
                case 'Generate Report':
                    message = 'Generating sales report...';
                    break;
                case 'Settings':
                    message = 'Opening settings panel...';
                    break;
            }
            
            this.showToast(message, 'success');
        }, 1500);
    }

    // Show Toast Notification
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `luxury-toast luxury-toast-${type}`;
        toast.textContent = message;

        // Add toast styles if not already added
        if (!document.querySelector('#toast-styles')) {
            const styles = `
                .luxury-toast {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    background: white;
                    color: var(--text-dark);
                    padding: 15px 20px;
                    border-radius: 10px;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                    border-left: 4px solid var(--primary-gold);
                    z-index: 1002;
                    transform: translateX(400px);
                    transition: transform 0.3s ease;
                }
                .luxury-toast.show {
                    transform: translateX(0);
                }
                .luxury-toast-success {
                    border-left-color: var(--success);
                }
                .luxury-toast-error {
                    border-left-color: var(--error);
                }
                .luxury-toast-warning {
                    border-left-color: var(--warning);
                }
            `;
            const styleSheet = document.createElement('style');
            styleSheet.id = 'toast-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }

        document.body.appendChild(toast);

        // Show toast
        setTimeout(() => toast.classList.add('show'), 100);

        // Auto remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize Dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new EliteDashboard();
    
    // Console welcome message
    console.log('🎯 Elite Bazaar Admin Dashboard Initialized');
    console.log('📊 Luxury analytics ready');
    console.log('🔔 Notification system engaged');
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EliteDashboard;
}