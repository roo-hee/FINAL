// ===== ELITE BAZAAR CUSTOMERS MANAGEMENT - LUXURY FUNCTIONALITY =====

class EliteCustomers {
    constructor() {
        this.init();
    }

    init() {
        this.initializeSearch();
        this.initializeEventListeners();
        this.initializeDropdowns();
        this.initializeAnimations();
    }

    // Initialize Search Functionality
    initializeSearch() {
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.addEventListener('input', this.debounce((e) => {
                this.handleSearch(e.target.value);
            }, 300));
        }
    }

    // Debounce Search
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Handle Search
    handleSearch(query) {
        const customerCards = document.querySelectorAll('.customer-card');
        const searchTerm = query.toLowerCase().trim();

        customerCards.forEach(card => {
            const name = card.querySelector('.customer-name').textContent.toLowerCase();
            const email = card.querySelector('.customer-email').textContent.toLowerCase();
            const location = card.querySelector('.customer-location span').textContent.toLowerCase();
            
            if (name.includes(searchTerm) || email.includes(searchTerm) || location.includes(searchTerm)) {
                card.style.display = 'block';
                card.classList.add('fade-in-up');
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Initialize Event Listeners
    initializeEventListeners() {
        // Customer actions are handled via onclick attributes
    }

    // Initialize Dropdowns
    initializeDropdowns() {
        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.dropdown')) {
                document.querySelectorAll('.dropdown-menu').forEach(menu => {
                    menu.style.opacity = '0';
                    menu.style.visibility = 'hidden';
                    menu.style.transform = 'translateY(-10px)';
                });
            }
        });
    }

    // Initialize Animations
    initializeAnimations() {
        // Animate customer cards on scroll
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

        document.querySelectorAll('.customer-card').forEach(card => {
            observer.observe(card);
        });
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
                .luxury-toast-info {
                    border-left-color: var(--info);
                }
                .luxury-toast-vip {
                    border-left-color: var(--vip);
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

    // Update customer status with animation
    updateCustomerStatus(customerId, newStatus) {
        const customerCard = document.querySelector(`.customer-card[data-customer="${customerId}"]`);
        
        if (customerCard) {
            customerCard.classList.add('updating');
            
            const statusElement = customerCard.querySelector('.customer-status');
            if (statusElement) {
                // Animate status change
                statusElement.style.transform = 'scale(0.8)';
                statusElement.style.opacity = '0.6';
                
                setTimeout(() => {
                    statusElement.textContent = newStatus;
                    statusElement.className = `customer-status ${newStatus.toLowerCase()}`;
                    statusElement.style.transform = 'scale(1)';
                    statusElement.style.opacity = '1';
                    customerCard.classList.remove('updating');
                }, 300);
            }
        }
    }

    // Toggle VIP status
    toggleVIPStatus(customerId, isVIP) {
        const customerCard = document.querySelector(`.customer-card[data-customer="${customerId}"]`);
        
        if (customerCard) {
            customerCard.classList.add('updating');
            
            setTimeout(() => {
                if (isVIP) {
                    customerCard.classList.add('vip');
                    customerCard.classList.remove('premium', 'new');
                    // Add VIP badge
                    const avatar = customerCard.querySelector('.customer-avatar');
                    if (!avatar.querySelector('.vip-badge')) {
                        const vipBadge = document.createElement('div');
                        vipBadge.className = 'vip-badge';
                        vipBadge.innerHTML = '<i class="fas fa-crown"></i>';
                        avatar.appendChild(vipBadge);
                    }
                } else {
                    customerCard.classList.remove('vip');
                    // Remove VIP badge
                    const vipBadge = customerCard.querySelector('.vip-badge');
                    if (vipBadge) {
                        vipBadge.remove();
                    }
                }
                customerCard.classList.remove('updating');
            }, 300);
        }
    }
}

// Global functions for onclick attributes
function openAddCustomerModal() {
    const modal = document.getElementById('addCustomerModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeAddCustomerModal() {
    const modal = document.getElementById('addCustomerModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function viewCustomer(customerId) {
    showToast(`Loading customer ${customerId} profile...`, 'info');
    // In real implementation, this would open customer details modal
}

function editCustomer(customerId) {
    showToast(`Editing customer ${customerId}...`, 'info');
    openAddCustomerModal(); // Reusing the same modal for demo
    document.querySelector('.modal-header h2').textContent = 'Edit Customer';
    document.querySelector('.modal-footer .luxury-btn').textContent = 'Update Customer';
}

function sendMessage(customerId) {
    showToast(`Preparing message for customer ${customerId}...`, 'info');
    // In real implementation, this would open message composer
}

function toggleVIP(customerId) {
    const customerCard = document.querySelector(`.customer-card[data-customer="${customerId}"]`) || 
                        document.querySelector(`.customer-card:nth-child(${customerId})`);
    const isCurrentlyVIP = customerCard.classList.contains('vip');
    
    const customers = new EliteCustomers();
    customers.toggleVIPStatus(customerId, !isCurrentlyVIP);
    
    if (!isCurrentlyVIP) {
        showToast(`Customer ${customerId} promoted to VIP status! 🎉`, 'vip');
    } else {
        showToast(`VIP status removed from customer ${customerId}`, 'warning');
    }
}

function activateCustomer(customerId) {
    const customers = new EliteCustomers();
    customers.updateCustomerStatus(customerId, 'Active');
    showToast(`Customer ${customerId} activated successfully`, 'success');
}

function deactivateCustomer(customerId) {
    if (confirm(`Are you sure you want to deactivate customer ${customerId}?`)) {
        const customers = new EliteCustomers();
        customers.updateCustomerStatus(customerId, 'Inactive');
        showToast(`Customer ${customerId} deactivated`, 'warning');
    }
}

function deleteCustomer(customerId) {
    if (confirm(`Are you sure you want to permanently delete customer ${customerId}? This action cannot be undone.`)) {
        const customerCard = document.querySelector(`.customer-card[data-customer="${customerId}"]`) || 
                            document.querySelector(`.customer-card:nth-child(${customerId})`);
        
        // Show loading state
        customerCard.style.opacity = '0.5';
        customerCard.style.pointerEvents = 'none';

        // Simulate deletion
        setTimeout(() => {
            customerCard.style.transform = 'scale(0.8)';
            customerCard.style.opacity = '0';
            
            setTimeout(() => {
                customerCard.remove();
                showToast(`Customer ${customerId} deleted successfully`, 'success');
            }, 300);
        }, 1000);
    }
}

function filterCustomers() {
    const statusFilter = document.querySelector('.filter-select:nth-child(1)').value;
    const typeFilter = document.querySelector('.filter-select:nth-child(3)').value;
    
    const customerCards = document.querySelectorAll('.customer-card');
    
    customerCards.forEach(card => {
        let shouldShow = true;
        
        // Status filter
        if (statusFilter !== 'all') {
            const isActive = card.querySelector('.customer-status').textContent.toLowerCase() === 'active';
            if (statusFilter === 'active' && !isActive) shouldShow = false;
            if (statusFilter === 'inactive' && isActive) shouldShow = false;
            if (statusFilter === 'vip' && !card.classList.contains('vip')) shouldShow = false;
            if (statusFilter === 'new' && !card.classList.contains('new')) shouldShow = false;
        }
        
        // Type filter
        if (typeFilter !== 'all') {
            if (typeFilter === 'vip' && !card.classList.contains('vip')) shouldShow = false;
            if (typeFilter === 'premium' && !card.classList.contains('premium')) shouldShow = false;
            if (typeFilter === 'regular' && (card.classList.contains('vip') || card.classList.contains('premium'))) shouldShow = false;
            if (typeFilter === 'wholesale') {
                // Wholesale logic would go here
                shouldShow = false; // Demo purposes
            }
        }
        
        card.style.display = shouldShow ? 'block' : 'none';
        if (shouldShow) {
            card.classList.add('fade-in-up');
        }
    });
    
    showToast(`Customers filtered by ${statusFilter}`, 'info');
}

function sortCustomers() {
    const sortBy = document.querySelector('.filter-select:nth-child(2)').value;
    showToast(`Customers sorted by ${sortBy}`, 'info');
    // In real implementation, this would sort the customer cards
}

// Global toast function
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `luxury-toast luxury-toast-${type}`;
    toast.textContent = message;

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
            .luxury-toast-info {
                border-left-color: var(--info);
            }
            .luxury-toast-vip {
                border-left-color: var(--vip);
            }
        `;
        const styleSheet = document.createElement('style');
        styleSheet.id = 'toast-styles';
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }

    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new EliteCustomers();
    
    // Handle form submission
    const addCustomerForm = document.getElementById('addCustomerForm');
    if (addCustomerForm) {
        addCustomerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = this.querySelector('.luxury-btn');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding...';
            submitBtn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Show success message
                showToast('Customer added successfully!', 'success');
                closeAddCustomerModal();
                
                // Reset form
                addCustomerForm.reset();
            }, 2000);
        });
    }

    // Close modal when clicking outside
    const modal = document.getElementById('addCustomerModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeAddCustomerModal();
            }
        });
    }
    
    // Console welcome message
    console.log('🎯 Elite Bazaar Customers Management Initialized');
    console.log('👥 Luxury customer management ready');
    console.log('👑 VIP customer system engaged');
});