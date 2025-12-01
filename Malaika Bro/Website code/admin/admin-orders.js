// ===== ELITE BAZAAR ORDERS MANAGEMENT - LUXURY FUNCTIONALITY =====

class EliteOrders {
    constructor() {
        this.selectedOrders = new Set();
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
        const orderRows = document.querySelectorAll('.order-row');
        const searchTerm = query.toLowerCase().trim();

        orderRows.forEach(row => {
            const orderId = row.querySelector('.order-id-text').textContent.toLowerCase();
            const customerName = row.querySelector('.customer-name').textContent.toLowerCase();
            const customerEmail = row.querySelector('.customer-contact').textContent.toLowerCase();
            
            if (orderId.includes(searchTerm) || customerName.includes(searchTerm) || customerEmail.includes(searchTerm)) {
                row.style.display = '';
                row.classList.add('fade-in-up');
            } else {
                row.style.display = 'none';
            }
        });
    }

    // Initialize Event Listeners
    initializeEventListeners() {
        // Bulk actions are handled via onclick attributes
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
        // Animate order rows on scroll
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

        document.querySelectorAll('.order-row').forEach(row => {
            observer.observe(row);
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

    // Update order status with animation
    updateOrderStatus(orderId, newStatus, newStatusText) {
        const orderRow = document.querySelector(`.order-row[data-order="${orderId}"]`) || 
                        document.querySelector(`.order-row:has(.order-id-text:contains("${orderId}"))`);
        
        if (orderRow) {
            orderRow.classList.add('updating');
            
            const statusBadge = orderRow.querySelector('.status-badge');
            if (statusBadge) {
                // Animate status change
                statusBadge.style.transform = 'scale(0.8)';
                statusBadge.style.opacity = '0.6';
                
                setTimeout(() => {
                    statusBadge.className = `status-badge ${newStatus}`;
                    statusBadge.innerHTML = `<i class="fas fa-${this.getStatusIcon(newStatus)}"></i> ${newStatusText}`;
                    statusBadge.style.transform = 'scale(1)';
                    statusBadge.style.opacity = '1';
                    orderRow.classList.remove('updating');
                }, 300);
            }
        }
    }

    // Get status icon
    getStatusIcon(status) {
        const icons = {
            'pending': 'clock',
            'confirmed': 'check-circle',
            'processing': 'cog',
            'shipped': 'shipping-fast',
            'delivered': 'check-double',
            'cancelled': 'times-circle'
        };
        return icons[status] || 'circle';
    }
}

// Global functions for onclick attributes
function toggleSelectAll() {
    const selectAll = document.getElementById('selectAll');
    const orderSelects = document.querySelectorAll('.order-select');
    
    orderSelects.forEach(checkbox => {
        checkbox.checked = selectAll.checked;
    });
    
    updateSelectedOrders();
}

function updateSelectedOrders() {
    const orderSelects = document.querySelectorAll('.order-select:checked');
    const bulkActions = document.getElementById('bulkActions');
    const selectedCount = document.getElementById('selectedCount');
    
    if (orderSelects.length > 0) {
        bulkActions.style.display = 'flex';
        selectedCount.textContent = orderSelects.length;
    } else {
        bulkActions.style.display = 'none';
    }
}

function filterOrders() {
    const statusFilter = document.querySelector('.filter-select:nth-child(1)').value;
    const dateFilter = document.querySelector('.filter-select:nth-child(2)').value;
    
    const orderRows = document.querySelectorAll('.order-row');
    
    orderRows.forEach(row => {
        const rowStatus = row.getAttribute('data-status');
        let shouldShow = true;
        
        if (statusFilter !== 'all' && rowStatus !== statusFilter) {
            shouldShow = false;
        }
        
        // Date filtering logic would go here in real implementation
        
        row.style.display = shouldShow ? '' : 'none';
    });
    
    showToast(`Orders filtered by ${statusFilter}`, 'info');
}

function sortOrders() {
    const sortBy = document.querySelector('.filter-select:nth-child(3)').value;
    showToast(`Orders sorted by ${sortBy}`, 'info');
}

function exportOrders() {
    showToast('Preparing order export...', 'info');
    
    // Simulate export process
    setTimeout(() => {
        showToast('Order export completed successfully!', 'success');
    }, 2000);
}

function viewOrder(orderId) {
    const modal = document.getElementById('orderModal');
    const modalOrderId = document.getElementById('modalOrderId');
    
    modalOrderId.textContent = `#${orderId}`;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Simulate loading order details
    setTimeout(() => {
        const orderDetailsContent = document.querySelector('.order-details-content');
        orderDetailsContent.innerHTML = `
            <div class="order-summary">
                <h3>Order Summary</h3>
                <p>Order details for ${orderId} would be loaded here...</p>
            </div>
        `;
    }, 1000);
}

function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function editOrder(orderId) {
    showToast(`Editing order ${orderId}...`, 'info');
    // In real implementation, this would open an edit form
}

function confirmOrder(orderId) {
    const orders = new EliteOrders();
    orders.updateOrderStatus(orderId, 'confirmed', 'Confirmed');
    showToast(`Order ${orderId} confirmed successfully`, 'success');
}

function processOrder(orderId) {
    const orders = new EliteOrders();
    orders.updateOrderStatus(orderId, 'processing', 'Processing');
    showToast(`Order ${orderId} is now being processed`, 'success');
}

function shipOrder(orderId) {
    const orders = new EliteOrders();
    orders.updateOrderStatus(orderId, 'shipped', 'Shipped');
    showToast(`Order ${orderId} marked as shipped`, 'success');
}

function deliverOrder(orderId) {
    const orders = new EliteOrders();
    orders.updateOrderStatus(orderId, 'delivered', 'Delivered');
    showToast(`Order ${orderId} marked as delivered`, 'success');
}

function cancelOrder(orderId) {
    if (confirm(`Are you sure you want to cancel order ${orderId}? This action cannot be undone.`)) {
        const orders = new EliteOrders();
        orders.updateOrderStatus(orderId, 'cancelled', 'Cancelled');
        showToast(`Order ${orderId} has been cancelled`, 'warning');
    }
}

function trackOrder(orderId) {
    showToast(`Tracking information for ${orderId} would be displayed here`, 'info');
}

function printInvoice(orderId) {
    showToast(`Generating invoice for ${orderId}...`, 'info');
    setTimeout(() => {
        showToast('Invoice ready for printing', 'success');
    }, 1500);
}

function createReturn(orderId) {
    showToast(`Creating return for order ${orderId}...`, 'info');
}

function handleBulkAction(action) {
    // Action is handled in applyBulkAction
}

function applyBulkAction() {
    const bulkSelect = document.querySelector('.bulk-select');
    const action = bulkSelect.value;
    const selectedOrders = document.querySelectorAll('.order-select:checked');
    
    if (selectedOrders.length === 0) {
        showToast('Please select at least one order', 'warning');
        return;
    }
    
    if (!action) {
        showToast('Please select a bulk action', 'warning');
        return;
    }
    
    const orders = new EliteOrders();
    
    selectedOrders.forEach(checkbox => {
        const orderRow = checkbox.closest('.order-row');
        const orderId = orderRow.querySelector('.order-id-text').textContent;
        
        switch(action) {
            case 'confirm':
                orders.updateOrderStatus(orderId, 'confirmed', 'Confirmed');
                break;
            case 'process':
                orders.updateOrderStatus(orderId, 'processing', 'Processing');
                break;
            case 'ship':
                orders.updateOrderStatus(orderId, 'shipped', 'Shipped');
                break;
            case 'cancel':
                orders.updateOrderStatus(orderId, 'cancelled', 'Cancelled');
                break;
            case 'export':
                // Export logic would go here
                break;
        }
    });
    
    showToast(`Bulk action "${action}" applied to ${selectedOrders.length} orders`, 'success');
    
    // Reset bulk actions
    bulkSelect.value = '';
    document.getElementById('selectAll').checked = false;
    updateSelectedOrders();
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
    new EliteOrders();
    
    // Close modal when clicking outside
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeOrderModal();
            }
        });
    }
    
    // Console welcome message
    console.log('🎯 Elite Bazaar Orders Management Initialized');
    console.log('📦 Luxury order tracking ready');
    console.log('🚚 Advanced order processing engaged');
});