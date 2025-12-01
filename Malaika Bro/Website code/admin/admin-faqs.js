// ===== ELITE BAZAAR FAQS MANAGEMENT - ULTRA LUXURY FUNCTIONALITY =====

class EliteFAQs {
    constructor() {
        this.selectedFAQs = new Set();
        this.bulkMode = false;
        this.init();
    }

    init() {
        this.initializeSearch();
        this.initializeFilters();
        this.initializeFAQActions();
        this.initializeBulkActions();
        this.initializeRangeSlider();
        this.initializeEditor();
        this.initializeAnimations();
        this.bindKeyboardShortcuts();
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
        const faqItems = document.querySelectorAll('.faq-item');
        const searchTerm = query.toLowerCase().trim();

        if (!searchTerm) {
            faqItems.forEach(item => item.style.display = 'flex');
            return;
        }

        faqItems.forEach(item => {
            const question = item.querySelector('h3').textContent.toLowerCase();
            const answer = item.querySelector('.faq-body p').textContent.toLowerCase();
            const category = item.querySelector('.faq-category').textContent.toLowerCase();
            
            if (question.includes(searchTerm) || answer.includes(searchTerm) || category.includes(searchTerm)) {
                item.style.display = 'flex';
                item.classList.add('fade-in-up');
            } else {
                item.style.display = 'none';
            }
        });

        this.showToast(`${this.getVisibleFAQsCount()} FAQs found`, 'info');
    }

    // Get count of visible FAQs
    getVisibleFAQsCount() {
        return document.querySelectorAll('.faq-item[style*="display: flex"]').length;
    }

    // Initialize Filters
    initializeFilters() {
        const filterSelect = document.querySelector('.filter-select');
        const sortSelect = document.querySelector('.sort-select');

        if (filterSelect) {
            filterSelect.addEventListener('change', () => {
                this.filterByCategory(filterSelect.value);
            });
        }

        if (sortSelect) {
            sortSelect.addEventListener('change', () => {
                this.sortFAQs(sortSelect.value);
            });
        }
    }

    // Filter FAQs by category
    filterByCategory(category) {
        const faqItems = document.querySelectorAll('.faq-item');
        
        if (category === 'All Categories') {
            faqItems.forEach(item => item.style.display = 'flex');
            return;
        }

        faqItems.forEach(item => {
            const itemCategory = item.querySelector('.faq-category span').textContent;
            if (itemCategory === category) {
                item.style.display = 'flex';
                item.classList.add('fade-in-up');
            } else {
                item.style.display = 'none';
            }
        });

        this.showToast(`Showing ${category} FAQs`, 'info');
    }

    // Sort FAQs
    sortFAQs(sortBy) {
        const faqList = document.querySelector('.faqs-list');
        const faqItems = Array.from(document.querySelectorAll('.faq-item'));

        faqItems.sort((a, b) => {
            switch(sortBy) {
                case 'Newest First':
                    return this.getFAQDate(b) - this.getFAQDate(a);
                case 'Oldest First':
                    return this.getFAQDate(a) - this.getFAQDate(b);
                case 'Most Viewed':
                    return this.getViewCount(b) - this.getViewCount(a);
                case 'Alphabetical':
                    return this.getFAQTitle(a).localeCompare(this.getFAQTitle(b));
                default:
                    return 0;
            }
        });

        // Clear and re-add sorted items
        faqList.innerHTML = '';
        faqItems.forEach(item => faqList.appendChild(item));

        this.showToast(`FAQs sorted by ${sortBy}`, 'success');
    }

    // Helper methods for sorting
    getFAQDate(faqItem) {
        const dateText = faqItem.querySelector('.meta-item:first-child span').textContent;
        const dateStr = dateText.replace('Updated: ', '').replace('Created: ', '');
        return new Date(dateStr);
    }

    getViewCount(faqItem) {
        const viewsText = faqItem.querySelector('.stat:first-child span').textContent;
        return parseInt(viewsText.replace(' views', '').replace(',', ''));
    }

    getFAQTitle(faqItem) {
        return faqItem.querySelector('h3').textContent;
    }

    // Initialize FAQ Actions
    initializeFAQActions() {
        // Checkbox selection
        const checkboxes = document.querySelectorAll('.faq-select');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const faqId = this.getFAQId(e.target.closest('.faq-item'));
                if (e.target.checked) {
                    this.selectedFAQs.add(faqId);
                } else {
                    this.selectedFAQs.delete(faqId);
                }
                this.updateSelectedCount();
            });
        });
    }

    // Get FAQ ID from element
    getFAQId(faqElement) {
        return Array.from(document.querySelectorAll('.faq-item')).indexOf(faqElement) + 1;
    }

    // Toggle Bulk Select Mode
    toggleBulkSelect() {
        this.bulkMode = !this.bulkMode;
        const bulkActionsBar = document.getElementById('bulkActionsBar');
        const checkboxes = document.querySelectorAll('.faq-checkbox');

        if (this.bulkMode) {
            bulkActionsBar.style.display = 'flex';
            checkboxes.forEach(cb => cb.style.display = 'block');
            this.showToast('Bulk select mode enabled', 'info');
        } else {
            bulkActionsBar.style.display = 'none';
            checkboxes.forEach(cb => {
                cb.style.display = 'none';
                cb.querySelector('input').checked = false;
            });
            this.selectedFAQs.clear();
            this.updateSelectedCount();
        }
    }

    // Update selected count display
    updateSelectedCount() {
        const countElement = document.getElementById('selectedCount');
        if (countElement) {
            countElement.textContent = this.selectedFAQs.size;
        }
    }

    // Initialize Bulk Actions
    initializeBulkActions() {
        // Bulk actions are handled by global functions
    }

    // Handle Bulk Action Selection
    handleBulkAction(action) {
        console.log('Bulk action selected:', action);
    }

    // Apply Bulk Action
    applyBulkAction() {
        const actionSelect = document.querySelector('.bulk-action-select');
        const action = actionSelect.value;

        if (!action) {
            this.showToast('Please select a bulk action', 'warning');
            return;
        }

        if (this.selectedFAQs.size === 0) {
            this.showToast('No FAQs selected', 'warning');
            return;
        }

        const actionMap = {
            'publish': 'Publishing',
            'draft': 'Moving to draft',
            'delete': 'Deleting',
            'export': 'Exporting',
            'category': 'Changing category'
        };

        this.showToast(`${actionMap[action]} ${this.selectedFAQs.size} FAQs...`, 'info');

        // Simulate action
        setTimeout(() => {
            this.selectedFAQs.forEach(faqId => {
                this.performBulkAction(action, faqId);
            });

            this.showToast(`${actionMap[action]} completed successfully!`, 'success');
            this.toggleBulkSelect(); // Exit bulk mode
        }, 2000);
    }

    // Perform individual bulk action
    performBulkAction(action, faqId) {
        console.log(`${action} FAQ ${faqId}`);
        // In real implementation, this would make API calls
    }

    // Initialize Range Slider
    initializeRangeSlider() {
        const rangeSlider = document.querySelector('.helpful-range');
        const rangeValue = document.querySelector('.range-value');

        if (rangeSlider && rangeValue) {
            rangeSlider.addEventListener('input', (e) => {
                const value = e.target.value;
                rangeValue.textContent = `${value}%`;
                
                // Change color based on value
                if (value >= 80) {
                    rangeValue.style.color = 'var(--success)';
                } else if (value >= 60) {
                    rangeValue.style.color = 'var(--warning)';
                } else {
                    rangeValue.style.color = 'var(--error)';
                }
            });
        }
    }

    // Initialize Editor
    initializeEditor() {
        const toolbarBtns = document.querySelectorAll('.toolbar-btn');
        const editor = document.querySelector('.editor');

        toolbarBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const command = this.getEditorCommand(btn.querySelector('i').className);
                document.execCommand(command, false, null);
                editor.focus();
            });
        });
    }

    // Get editor command from icon class
    getEditorCommand(iconClass) {
        const commandMap = {
            'fas fa-bold': 'bold',
            'fas fa-italic': 'italic',
            'fas fa-list-ul': 'insertUnorderedList',
            'fas fa-link': 'createLink'
        };
        
        for (const [icon, command] of Object.entries(commandMap)) {
            if (iconClass.includes(icon.split(' ')[2])) {
                return command;
            }
        }
        return 'bold';
    }

    // Initialize Animations
    initializeAnimations() {
        // Animate FAQ items on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.faq-item').forEach(item => {
            observer.observe(item);
        });

        // Add hover effects
        document.querySelectorAll('.faq-item').forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateX(10px)';
            });
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateX(0)';
            });
        });
    }

    // Bind Keyboard Shortcuts
    bindKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + F to focus search
            if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
                e.preventDefault();
                document.querySelector('.search-input').focus();
            }
            
            // Ctrl/Cmd + N to add new FAQ
            if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
                e.preventDefault();
                openAddFAQModal();
            }
            
            // Ctrl/Cmd + B to toggle bulk select
            if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
                e.preventDefault();
                this.toggleBulkSelect();
            }
            
            // Escape to cancel bulk select
            if (e.key === 'Escape' && this.bulkMode) {
                this.toggleBulkSelect();
            }
        });
    }

    // Show Toast Notification
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `luxury-toast luxury-toast-${type}`;
        toast.innerHTML = `
            <div class="toast-icon">
                ${this.getToastIcon(type)}
            </div>
            <div class="toast-message">${message}</div>
            <button class="toast-close">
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
                    box-shadow: 0 20px 40px rgba(0,0,0,0.2);
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    max-width: 400px;
                    z-index: 9998;
                    border-left: 4px solid var(--primary-gold);
                    animation: slideInRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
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
                    font-weight: 500;
                }
                .toast-close {
                    background: none;
                    border: none;
                    color: var(--text-light);
                    cursor: pointer;
                    font-size: 14px;
                    padding: 5px;
                    transition: color 0.3s ease;
                }
                .toast-close:hover {
                    color: var(--error);
                }
                @keyframes slideInRight {
                    from { transform: translateX(400px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            const styleSheet = document.createElement('style');
            styleSheet.id = 'luxury-toast-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }

        document.body.appendChild(toast);

        // Close button functionality
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.remove();
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.animation = 'slideInRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) reverse';
                setTimeout(() => {
                    if (toast.parentNode) {
                        toast.remove();
                    }
                }, 400);
            }
        }, 5000);
    }

    // Get toast icon based on type
    getToastIcon(type) {
        const icons = {
            success: '<i class="fas fa-check-circle" style="color: var(--success);"></i>',
            error: '<i class="fas fa-exclamation-circle" style="color: var(--error);"></i>',
            warning: '<i class="fas fa-exclamation-triangle" style="color: var(--warning);"></i>',
            info: '<i class="fas fa-info-circle" style="color: var(--info);"></i>'
        };
        return icons[type] || icons.info;
    }
}

// ===== GLOBAL FUNCTIONS =====

// Modal Functions
function openAddFAQModal() {
    const modal = document.getElementById('addFAQModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Focus on question input
    setTimeout(() => {
        modal.querySelector('input[type="text"]').focus();
    }, 300);
}

function closeAddFAQModal() {
    const modal = document.getElementById('addFAQModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// FAQ Action Functions
function editFAQ(faqId) {
    const faqs = new EliteFAQs();
    faqs.showToast(`Editing FAQ #${faqId}`, 'info');
    
    // Open modal with existing data
    openAddFAQModal();
    document.querySelector('.modal-header h2').innerHTML = '<i class="fas fa-edit"></i> Edit FAQ';
    document.querySelector('.modal-footer .luxury-btn:last-child').innerHTML = '<i class="fas fa-save"></i> Update FAQ';
    
    // In real implementation, load FAQ data into form
    console.log('Loading FAQ data for editing:', faqId);
}

function deleteFAQ(faqId) {
    if (confirm(`Are you sure you want to delete FAQ #${faqId}? This action cannot be undone.`)) {
        const faqItem = document.querySelector(`.faq-item:nth-child(${faqId})`);
        
        // Show loading state
        faqItem.style.opacity = '0.5';
        faqItem.style.pointerEvents = 'none';
        
        // Animate removal
        setTimeout(() => {
            faqItem.style.transform = 'translateX(-100px)';
            faqItem.style.opacity = '0';
            
            setTimeout(() => {
                faqItem.remove();
                const faqs = new EliteFAQs();
                faqs.showToast('FAQ deleted successfully', 'success');
            }, 300);
        }, 1000);
    }
}

function publishFAQ(faqId) {
    const faqItem = document.querySelector(`.faq-item:nth-child(${faqId})`);
    const statusBadge = faqItem.querySelector('.faq-status');
    
    // Update status
    statusBadge.className = 'faq-status active';
    statusBadge.innerHTML = '<i class="fas fa-check-circle"></i> Active';
    
    // Update button
    const publishBtn = faqItem.querySelector('.publish-btn');
    publishBtn.innerHTML = '<i class="fas fa-eye"></i> Preview';
    publishBtn.className = 'action-btn preview-btn';
    publishBtn.onclick = function() { previewFAQ(faqId); };
    
    const faqs = new EliteFAQs();
    faqs.showToast('FAQ published successfully!', 'success');
}

function previewFAQ(faqId) {
    const faqs = new EliteFAQs();
    faqs.showToast(`Previewing FAQ #${faqId}`, 'info');
    // In real implementation, open preview modal
}

// Bulk Action Functions
function toggleBulkSelect() {
    const faqs = new EliteFAQs();
    faqs.toggleBulkSelect();
}

function handleBulkAction(action) {
    console.log('Bulk action selected:', action);
}

function applyBulkAction() {
    const faqs = new EliteFAQs();
    faqs.applyBulkAction();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const faqs = new EliteFAQs();
    
    // Close modal when clicking outside
    const modal = document.getElementById('addFAQModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeAddFAQModal();
            }
        });
    }

    // Handle form submission
    const addFAQForm = document.getElementById('addFAQForm');
    if (addFAQForm) {
        addFAQForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = this.querySelector('.luxury-btn:last-child');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success message
                faqs.showToast('FAQ saved successfully!', 'success');
                closeAddFAQModal();
                
                // Reset form
                addFAQForm.reset();
                document.querySelector('.range-value').textContent = '80%';
            }, 2000);
        });
    }
    
    // Add keyboard shortcuts help
    console.log('%c🎮 FAQs Management Keyboard Shortcuts:', 'color: #D4AF37; font-size: 16px; font-weight: bold;');
    console.log('%c• Ctrl/Cmd + F: Focus search', 'color: #666;');
    console.log('%c• Ctrl/Cmd + N: Add new FAQ', 'color: #666;');
    console.log('%c• Ctrl/Cmd + B: Toggle bulk select', 'color: #666;');
    console.log('%c• Escape: Cancel bulk select', 'color: #666;');
    
    // Welcome message
    console.log('%c❓ Elite Bazaar FAQs Management Initialized', 'color: #D4AF37; font-size: 18px; font-weight: bold;');
    console.log('%c📚 Knowledge base system ready', 'color: #3498db;');
    console.log('%c✨ Advanced FAQ management engaged', 'color: #9b59b6;');
});