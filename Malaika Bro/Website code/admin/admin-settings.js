
class EliteSettings {
    constructor() {
        this.currentTab = 'general';
        this.unsavedChanges = false;
        this.init();
    }

    init() {
        this.initializeTabs();
        this.initializeFormHandlers();
        this.initializeAutoSave();
        this.initializeAnimations();
        this.initializeSwitchToggles();
        this.bindEvents();
    }

    // Initialize Tab Navigation
    initializeTabs() {
        const tabs = document.querySelectorAll('.settings-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabId = tab.getAttribute('data-tab');
                this.switchTab(tabId);
            });
        });
    }

    // Switch between tabs
    switchTab(tabId) {
        // Update active tab
        document.querySelectorAll('.settings-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`.settings-tab[data-tab="${tabId}"]`).classList.add('active');

        // Show corresponding content
        document.querySelectorAll('.settings-tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabId}-tab`).classList.add('active');

        this.currentTab = tabId;
        this.showToast(`Switched to ${tabId.charAt(0).toUpperCase() + tabId.slice(1)} settings`, 'info');
    }

    // Initialize form handlers
    initializeFormHandlers() {
        const inputs = document.querySelectorAll('.luxury-input, .luxury-select, .luxury-textarea');
        inputs.forEach(input => {
            input.addEventListener('change', () => {
                this.unsavedChanges = true;
                this.updateSaveButton();
            });
        });
    }

    // Initialize auto-save
    initializeAutoSave() {
        setInterval(() => {
            if (this.unsavedChanges) {
                this.autoSave();
            }
        }, 30000); // Auto-save every 30 seconds
    }

    // Auto-save functionality
    autoSave() {
        console.log('Auto-saving settings...');
        this.showToast('Settings auto-saved', 'info');
        this.unsavedChanges = false;
        this.updateSaveButton();
    }

    // Initialize animations
    initializeAnimations() {
        // Animate setting cards on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.setting-item, .payment-method-card, .shipping-option-card, .security-card').forEach(el => {
            observer.observe(el);
        });
    }

    // Initialize switch toggles
    initializeSwitchToggles() {
        const switches = document.querySelectorAll('.luxury-switch input');
        switches.forEach(switchEl => {
            switchEl.addEventListener('change', (e) => {
                const methodName = e.target.closest('.payment-method-card').querySelector('h4').textContent;
                const status = e.target.checked ? 'enabled' : 'disabled';
                this.showToast(`${methodName} ${status}`, e.target.checked ? 'success' : 'warning');
                this.unsavedChanges = true;
                this.updateSaveButton();
            });
        });
    }

    // Update save button state
    updateSaveButton() {
        const saveBtn = document.querySelector('.save-all-btn');
        if (this.unsavedChanges) {
            saveBtn.innerHTML = '<i class="fas fa-save"></i> Save Changes*';
            saveBtn.classList.add('pulse');
        } else {
            saveBtn.innerHTML = '<i class="fas fa-save"></i> All Changes Saved';
            saveBtn.classList.remove('pulse');
        }
    }

    // Save all settings
    saveAllSettings() {
        if (!this.unsavedChanges) {
            this.showToast('No changes to save', 'info');
            return;
        }

        // Show loading state
        const saveBtn = document.querySelector('.save-all-btn');
        const originalText = saveBtn.innerHTML;
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
        saveBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            saveBtn.innerHTML = originalText;
            saveBtn.disabled = false;
            
            this.unsavedChanges = false;
            this.updateSaveButton();
            this.showSuccessModal();
            this.showToast('All settings saved successfully!', 'success');
            
            // Log saved settings
            this.logSettings();
        }, 2000);
    }

    // Show success modal
    showSuccessModal() {
        const modal = document.getElementById('successModal');
        modal.style.display = 'flex';
        
        // Close modal after 3 seconds
        setTimeout(() => {
            this.closeSuccessModal();
        }, 3000);
    }

    // Close success modal
    closeSuccessModal() {
        const modal = document.getElementById('successModal');
        modal.style.display = 'none';
    }

    // Log saved settings (for demo)
    logSettings() {
        const settings = {};
        
        // General settings
        settings.storeName = document.querySelector('input[placeholder="Enter store name"]').value;
        settings.currency = document.querySelector('select').value;
        
        // Payment methods
        settings.paymentMethods = [];
        document.querySelectorAll('.payment-method-card').forEach(card => {
            const name = card.querySelector('h4').textContent;
            const enabled = card.querySelector('input[type="checkbox"]').checked;
            settings.paymentMethods.push({ name, enabled });
        });
        
        console.log('Saved Settings:', settings);
    }

    // Show toast notification
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `luxury-toast luxury-toast-${type}`;
        toast.innerHTML = `
            <div class="toast-icon">
                ${this.getToastIcon(type)}
            </div>
            <div class="toast-message">${message}</div>
            <button class="toast-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Add toast styles if not present
        if (!document.querySelector('#luxury-toast-styles')) {
            const styles = `
                .luxury-toast {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    background: white;
                    color: var(--text-dark);
                    padding: 20px 25px;
                    border-radius: 15px;
                    box-shadow: 0 15px 35px rgba(0,0,0,0.2);
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    max-width: 400px;
                    z-index: 9998;
                    border-left: 4px solid var(--primary-gold);
                    animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 4.7s forwards;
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
                .luxury-toast-info {
                    border-left-color: var(--info);
                }
                .toast-icon {
                    font-size: 20px;
                }
                .toast-message {
                    flex: 1;
                    font-size: 14px;
                }
                .toast-close {
                    background: none;
                    border: none;
                    color: var(--text-light);
                    cursor: pointer;
                    font-size: 14px;
                    padding: 5px;
                }
                @keyframes slideInRight {
                    from { transform: translateX(400px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    to { transform: translateX(400px); opacity: 0; }
                }
            `;
            const styleSheet = document.createElement('style');
            styleSheet.id = 'luxury-toast-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }

        document.body.appendChild(toast);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 5000);
    }

    // Get toast icon based on type
    getToastIcon(type) {
        const icons = {
            success: '<i class="fas fa-check-circle"></i>',
            error: '<i class="fas fa-exclamation-circle"></i>',
            warning: '<i class="fas fa-exclamation-triangle"></i>',
            info: '<i class="fas fa-info-circle"></i>'
        };
        return icons[type] || icons.info;
    }

    // Bind keyboard shortcuts
    bindEvents() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S to save
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                this.saveAllSettings();
            }
            
            // Escape to cancel
            if (e.key === 'Escape' && this.unsavedChanges) {
                if (confirm('You have unsaved changes. Are you sure you want to cancel?')) {
                    location.reload();
                }
            }
        });

        // Warn before leaving with unsaved changes
        window.addEventListener('beforeunload', (e) => {
            if (this.unsavedChanges) {
                e.preventDefault();
                e.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
            }
        });
    }
}

// Global functions for modal
function closeSuccessModal() {
    const settings = new EliteSettings();
    settings.closeSuccessModal();
}

function saveAllSettings() {
    const settings = new EliteSettings();
    settings.saveAllSettings();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const settings = new EliteSettings();
    
    // Add keyboard shortcuts help
    console.log('%c🎮 Settings Page Keyboard Shortcuts:', 'color: #D4AF37; font-size: 16px; font-weight: bold;');
    console.log('%c• Ctrl/Cmd + S: Save all settings', 'color: #666;');
    console.log('%c• Escape: Cancel changes', 'color: #666;');
    console.log('%c• Auto-save every 30 seconds', 'color: #27ae60;');
    
    // Welcome message
    console.log('%c⚙️ Elite Bazaar Settings Management Initialized', 'color: #D4AF37; font-size: 18px; font-weight: bold;');
    console.log('%c✨ Luxury configuration system ready', 'color: #8B0000;');
    console.log('%c🔒 Secure settings management engaged', 'color: #27ae60;');
});