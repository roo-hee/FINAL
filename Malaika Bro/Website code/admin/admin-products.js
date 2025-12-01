// ===== ELITE BAZAAR PRODUCTS MANAGEMENT - LUXURY FUNCTIONALITY =====

class EliteProducts {
    constructor() {
        this.init();
    }

    init() {
        this.initializeSearch();
        this.initializeFilters();
        this.initializeProductActions();
        this.initializeModal();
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
        const productCards = document.querySelectorAll('.product-card');
        const searchTerm = query.toLowerCase().trim();

        productCards.forEach(card => {
            const title = card.querySelector('.product-title').textContent.toLowerCase();
            const category = card.querySelector('.product-category').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || category.includes(searchTerm)) {
                card.style.display = 'block';
                card.classList.add('fade-in-up');
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Initialize Filters
    initializeFilters() {
        const filterSelects = document.querySelectorAll('.filter-select');
        filterSelects.forEach(select => {
            select.addEventListener('change', () => {
                this.applyFilters();
            });
        });
    }

    // Apply Filters
    applyFilters() {
        const categoryFilter = document.querySelector('.filter-select:nth-child(1)').value;
        const statusFilter = document.querySelector('.filter-select:nth-child(2)').value;
        const sortFilter = document.querySelector('.filter-select:nth-child(3)').value;

        // In real implementation, this would filter and sort products
        console.log('Applying filters:', { categoryFilter, statusFilter, sortFilter });
        this.showToast('Filters applied successfully', 'success');
    }

    // Initialize Product Actions
    initializeProductActions() {
        // Edit and delete buttons are handled via onclick attributes in HTML
    }

    // Initialize Modal
    initializeModal() {
        // Modal functions are defined globally for onclick attributes
    }

    // Initialize Animations
    initializeAnimations() {
        // Animate product cards on scroll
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

        document.querySelectorAll('.product-card').forEach(card => {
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

// Global functions for onclick attributes
function openAddProductModal() {
    const modal = document.getElementById('addProductModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeAddProductModal() {
    const modal = document.getElementById('addProductModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function editProduct(productId) {
    console.log('Editing product:', productId);
    // In real implementation, this would open edit modal with product data
    openAddProductModal(); // Reusing the same modal for demo
    document.querySelector('.modal-header h2').textContent = 'Edit Product';
    document.querySelector('.modal-footer .luxury-btn').textContent = 'Update Product';
    
    // Show success message
    setTimeout(() => {
        showToast('Product edit mode activated', 'success');
    }, 500);
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
        // Show loading state
        const deleteBtn = event.target.closest('.delete-btn');
        const originalHTML = deleteBtn.innerHTML;
        deleteBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        deleteBtn.disabled = true;

        // Simulate deletion
        setTimeout(() => {
            deleteBtn.innerHTML = originalHTML;
            deleteBtn.disabled = false;
            
            // In real implementation, this would make API call to delete product
            console.log('Deleting product:', productId);
            showToast('Product deleted successfully', 'success');
            
            // Remove product card from UI
            const productCard = deleteBtn.closest('.product-card');
            productCard.style.opacity = '0';
            productCard.style.transform = 'scale(0.8)';
            setTimeout(() => {
                productCard.remove();
            }, 300);
        }, 1500);
    }
}

// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    const addProductForm = document.getElementById('addProductForm');
    if (addProductForm) {
        addProductForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = this.querySelector('.luxury-btn');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Show success message
                showToast('Product added successfully!', 'success');
                closeAddProductModal();
                
                // Reset form
                addProductForm.reset();
            }, 2000);
        });
    }

    // Close modal when clicking outside
    const modal = document.getElementById('addProductModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeAddProductModal();
            }
        });
    }

    // Initialize products management system
    new EliteProducts();
    
    // Console welcome message
    console.log('🎯 Elite Bazaar Products Management Initialized');
    console.log('📦 Luxury product catalog ready');
    console.log('✨ Advanced filtering and search engaged');
});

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