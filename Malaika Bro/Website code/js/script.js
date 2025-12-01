// ===== ELEGANT E-COMMERCE JAVASCRIPT =====

// Global Variables
let cart = JSON.parse(localStorage.getItem('eliteCart')) || [];
let currentUser = JSON.parse(localStorage.getItem('eliteUser')) || null;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateCartCount();
});

// ===== APP INITIALIZATION =====
function initializeApp() {
    console.log('🛍️ EliteBazaar Initialized');
    
    // Page-specific initializations
    if (document.querySelector('.products-grid')) {
        initializeProductsPage();
    }
    
    if (document.querySelector('.product-details-layout')) {
        initializeProductDetails();
    }
    
    if (document.querySelector('.cart-items-section')) {
        initializeCartPage();
    }
    
    if (document.querySelector('.auth-container')) {
        initializeAuthPage();
    }
    
    // Initialize animations
    initializeAnimations();
}

// ===== EVENT LISTENERS SETUP =====
function setupEventListeners() {
    // Global event listeners
    document.addEventListener('click', handleGlobalClicks);
    
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
    }
    
    // Cart functionality
    document.addEventListener('cartUpdated', updateCartCount);
}

// ===== ANIMATIONS =====
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.product-card, .collection-card, .feature-item').forEach(el => {
        observer.observe(el);
    });

    // Floating cards animation
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
}

// ===== PRODUCTS PAGE FUNCTIONALITY =====
function initializeProductsPage() {
    console.log('📦 Products Page Initialized');
    
    // Filter functionality
    const filterCheckboxes = document.querySelectorAll('.luxury-checkbox input');
    const priceSlider = document.querySelector('.price-slider');
    const clearFiltersBtn = document.querySelector('.clear-filters-btn');
    const applyFiltersBtn = document.querySelector('.apply-filters-btn');
    
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterProducts);
    });
    
    if (priceSlider) {
        priceSlider.addEventListener('input', updatePriceDisplay);
    }
    
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }
    
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyFilters);
    }
    
    // Sort functionality
    const sortSelect = document.querySelector('.sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', sortProducts);
    }
    
    // View toggle
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', toggleView);
    });
    
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });
    
    // Wishlist buttons
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', toggleWishlist);
    });
}

function filterProducts() {
    console.log('🔍 Filtering products...');
    // Implement filter logic here
    showLoadingState();
    setTimeout(() => {
        hideLoadingState();
        showNotification('Filters applied successfully!', 'success');
    }, 1000);
}

function updatePriceDisplay() {
    const slider = document.querySelector('.price-slider');
    const display = document.querySelector('.price-display span');
    if (slider && display) {
        const value = slider.value;
        display.textContent = `$0 - $${value}`;
    }
}

function clearFilters() {
    const checkboxes = document.querySelectorAll('.luxury-checkbox input');
    const priceSlider = document.querySelector('.price-slider');
    
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    
    if (priceSlider) {
        priceSlider.value = 2500;
        updatePriceDisplay();
    }
    
    showNotification('Filters cleared!', 'info');
}

function applyFilters() {
    filterProducts();
}

function sortProducts() {
    const sortSelect = document.querySelector('.sort-select');
    const sortValue = sortSelect.value;
    
    console.log(`Sorting by: ${sortValue}`);
    showLoadingState();
    
    setTimeout(() => {
        hideLoadingState();
        showNotification(`Sorted by ${getSortLabel(sortValue)}`, 'success');
    }, 800);
}

function getSortLabel(value) {
    const labels = {
        'featured': 'Featured',
        'newest': 'Newest Arrivals',
        'price-low': 'Price: Low to High',
        'price-high': 'Price: High to Low',
        'rating': 'Customer Rating',
        'bestselling': 'Bestselling'
    };
    return labels[value] || value;
}

function toggleView(e) {
    const view = e.currentTarget.dataset.view;
    const productsGrid = document.getElementById('productsGrid');
    const viewButtons = document.querySelectorAll('.view-btn');
    
    // Update active button
    viewButtons.forEach(btn => btn.classList.remove('active'));
    e.currentTarget.classList.add('active');
    
    // Update grid layout
    productsGrid.className = `products-grid ${view}-view`;
    
    showNotification(`Switched to ${view} view`, 'info');
}

// ===== PRODUCT DETAILS FUNCTIONALITY =====
function initializeProductDetails() {
    console.log('🔍 Product Details Initialized');
    
    // Image gallery
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');
    const zoomBtn = document.getElementById('zoomBtn');
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const newImage = this.dataset.image;
            
            // Update main image
            mainImage.src = newImage;
            
            // Update active thumbnail
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Add transition effect
            mainImage.style.opacity = '0';
            setTimeout(() => {
                mainImage.style.opacity = '1';
            }, 150);
        });
    });
    
    // Zoom functionality
    if (zoomBtn) {
        zoomBtn.addEventListener('click', toggleZoom);
    }
    
    // Color selection
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            colorOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Strap selection
    const strapOptions = document.querySelectorAll('.strap-option');
    strapOptions.forEach(option => {
        option.addEventListener('click', function() {
            strapOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            updatePrice();
        });
    });
    
    // Quantity selector
    const minusBtn = document.querySelector('.minus-btn');
    const plusBtn = document.querySelector('.plus-btn');
    const quantityDisplay = document.querySelector('.quantity-display');
    
    if (minusBtn && plusBtn && quantityDisplay) {
        minusBtn.addEventListener('click', () => adjustQuantity(-1));
        plusBtn.addEventListener('click', () => adjustQuantity(1));
    }
    
    // Action buttons
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    const buyNowBtn = document.querySelector('.buy-now-btn');
    const wishlistBtn = document.querySelector('.wishlist-btn');
    
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', handleAddToCart);
    }
    
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', handleBuyNow);
    }
    
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', toggleWishlist);
    }
    
    // Tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            switchTab(tabId);
        });
    });
}

function toggleZoom() {
    const mainImage = document.getElementById('mainImage');
    mainImage.classList.toggle('zoomed');
    
    if (mainImage.classList.contains('zoomed')) {
        showNotification('Click anywhere to zoom out', 'info');
        document.addEventListener('click', closeZoom);
    }
}

function closeZoom(e) {
    if (!e.target.closest('.main-image')) {
        const mainImage = document.getElementById('mainImage');
        mainImage.classList.remove('zoomed');
        document.removeEventListener('click', closeZoom);
    }
}

function adjustQuantity(change) {
    const quantityDisplay = document.querySelector('.quantity-display');
    let quantity = parseInt(quantityDisplay.textContent);
    quantity += change;
    
    // Ensure quantity doesn't go below 1
    if (quantity < 1) quantity = 1;
    
    // Check stock (assuming max 10 for demo)
    if (quantity > 10) {
        showNotification('Maximum quantity reached!', 'warning');
        quantity = 10;
    }
    
    quantityDisplay.textContent = quantity;
}

function updatePrice() {
    // Update price based on selected options
    const currentPrice = document.querySelector('.current-price');
    const selectedStrap = document.querySelector('.strap-option.active .strap-price');
    
    if (selectedStrap && currentPrice) {
        const additionalCost = selectedStrap.textContent.replace('+', '').replace('$', '');
        // Implement price calculation logic
        console.log('Additional cost:', additionalCost);
    }
}

function switchTab(tabId) {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    // Update active tab button
    tabButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    
    // Show active tab panel
    tabPanels.forEach(panel => panel.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
}

// ===== CART FUNCTIONALITY =====
function initializeCartPage() {
    console.log('🛒 Cart Page Initialized');
    
    // Quantity controls
    const quantityBtns = document.querySelectorAll('.quantity-btn');
    quantityBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const isPlus = this.classList.contains('plus-btn');
            const quantityDisplay = this.parentElement.querySelector('.quantity-display');
            adjustCartQuantity(quantityDisplay, isPlus);
        });
    });
    
    // Remove buttons
    const removeBtns = document.querySelectorAll('.remove-btn');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const cartItem = this.closest('.cart-item');
            removeCartItem(cartItem);
        });
    });
    
    // Wishlist buttons
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const cartItem = this.closest('.cart-item');
            moveToWishlist(cartItem);
        });
    });
    
    // Clear cart button
    const clearCartBtn = document.querySelector('.clear-cart-btn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    // Promo code
    const promoApplyBtn = document.querySelector('.promo-apply-btn');
    if (promoApplyBtn) {
        promoApplyBtn.addEventListener('click', applyPromoCode);
    }
    
    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
    
    updateCartSummary();
}

function adjustCartQuantity(quantityDisplay, isPlus) {
    let quantity = parseInt(quantityDisplay.textContent);
    
    if (isPlus) {
        quantity++;
        if (quantity > 10) {
            showNotification('Maximum quantity reached!', 'warning');
            quantity = 10;
        }
    } else {
        quantity--;
        if (quantity < 1) quantity = 1;
    }
    
    quantityDisplay.textContent = quantity;
    updateCartSummary();
    showNotification('Quantity updated!', 'success');
}

function removeCartItem(cartItem) {
    cartItem.style.animation = 'slideOut 0.3s ease';
    
    setTimeout(() => {
        cartItem.remove();
        updateCartSummary();
        showNotification('Item removed from cart', 'info');
    }, 300);
}

function moveToWishlist(cartItem) {
    // Implement move to wishlist logic
    cartItem.style.animation = 'fadeOut 0.3s ease';
    
    setTimeout(() => {
        cartItem.remove();
        updateCartSummary();
        showNotification('Item moved to wishlist!', 'success');
    }, 300);
}

function clearCart() {
    const cartItems = document.querySelectorAll('.cart-item');
    
    if (cartItems.length === 0) {
        showNotification('Cart is already empty!', 'info');
        return;
    }
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cartItems.forEach(item => {
            item.style.animation = 'fadeOut 0.3s ease';
        });
        
        setTimeout(() => {
            document.querySelector('.cart-items-section').innerHTML = `
                <div class="empty-cart">
                    <div class="empty-icon">🛒</div>
                    <h3>Your cart is empty</h3>
                    <p>Discover our luxury collections</p>
                    <a href="products.html" class="primary-btn">Start Shopping</a>
                </div>
            `;
            updateCartSummary();
            showNotification('Cart cleared!', 'info');
        }, 400);
    }
}

function applyPromoCode() {
    const promoInput = document.querySelector('.promo-input');
    const promoCode = promoInput.value.trim();
    
    if (!promoCode) {
        showNotification('Please enter a promo code', 'warning');
        return;
    }
    
    // Simulate promo code validation
    showLoadingState();
    
    setTimeout(() => {
        hideLoadingState();
        
        const validPromoCodes = {
            'ELITE10': 10,
            'LUXURY20': 20,
            'WELCOME15': 15
        };
        
        if (validPromoCodes[promoCode]) {
            const discount = validPromoCodes[promoCode];
            showNotification(`🎉 Promo code applied! ${discount}% off`, 'success');
            promoInput.value = '';
        } else {
            showNotification('Invalid promo code', 'error');
        }
    }, 1500);
}

function updateCartSummary() {
    // Calculate totals based on cart items
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount();
    const tax = calculateTax(subtotal);
    const total = subtotal - discount + tax;
    
    // Update UI
    updateSummaryElement('.summary-row:nth-child(1) span:last-child', `$${subtotal.toFixed(2)}`);
    updateSummaryElement('.summary-row:nth-child(2) span:last-child', `-$${discount.toFixed(2)}`);
    updateSummaryElement('.summary-row:nth-child(3) span:last-child', 'FREE');
    updateSummaryElement('.summary-row:nth-child(4) span:last-child', `$${tax.toFixed(2)}`);
    updateSummaryElement('.total-amount', `$${total.toFixed(2)}`);
}

function calculateSubtotal() {
    // Calculate based on cart items
    return 2657.00; // Demo value
}

function calculateDiscount() {
    return 500.00; // Demo value
}

function calculateTax(subtotal) {
    return subtotal * 0.07; // 7% tax
}

function updateSummaryElement(selector, value) {
    const element = document.querySelector(selector);
    if (element) {
        element.textContent = value;
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'warning');
        return;
    }
    
    showLoadingState();
    
    setTimeout(() => {
        hideLoadingState();
        
        if (!currentUser) {
            showNotification('Please login to proceed with checkout', 'warning');
            // Redirect to login page
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            showNotification('Proceeding to secure checkout...', 'success');
            // Implement checkout logic
        }
    }, 1000);
}

// ===== AUTHENTICATION FUNCTIONALITY =====
function initializeAuthPage() {
    console.log('🔐 Auth Page Initialized');
    
    // Form submissions
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.querySelector('.signup-form form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Password toggle
    const togglePassword = document.getElementById('togglePassword');
    if (togglePassword) {
        togglePassword.addEventListener('click', togglePasswordVisibility);
    }
    
    // Form switching
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    
    if (showSignup && showLogin) {
        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            switchAuthForm('signup');
        });
        
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            switchAuthForm('login');
        });
    }
    
    // Social auth buttons
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', handleSocialAuth);
    });
}

function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const remember = formData.get('remember');
    
    // Simple validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'warning');
        return;
    }
    
    showAuthLoading();
    
    // Simulate API call
    setTimeout(() => {
        hideAuthLoading();
        
        // Demo authentication (replace with real API)
        if (email === 'demo@elitebazaar.com' && password === 'password') {
            currentUser = {
                id: 1,
                name: 'Demo User',
                email: email,
                remember: remember
            };
            
            localStorage.setItem('eliteUser', JSON.stringify(currentUser));
            showNotification('Welcome back to EliteBazaar!', 'success');
            
            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showNotification('Invalid email or password', 'error');
        }
    }, 2000);
}

function handleSignup(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const password = formData.get('password');
    const terms = formData.get('terms');
    
    // Validation
    if (!firstName || !lastName || !email || !password) {
        showNotification('Please fill in all fields', 'warning');
        return;
    }
    
    if (!terms) {
        showNotification('Please accept the terms and conditions', 'warning');
        return;
    }
    
    showAuthLoading();
    
    // Simulate API call
    setTimeout(() => {
        hideAuthLoading();
        
        currentUser = {
            id: Date.now(),
            name: `${firstName} ${lastName}`,
            email: email
        };
        
        localStorage.setItem('eliteUser', JSON.stringify(currentUser));
        showNotification('Welcome to EliteBazaar! Account created successfully.', 'success');
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 2000);
}

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password') || document.getElementById('signupPassword');
    const toggleBtn = document.getElementById('togglePassword');
    
    if (passwordInput && toggleBtn) {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        toggleBtn.textContent = isPassword ? '🙈' : '👁️';
    }
}

function switchAuthForm(formType) {
    const loginForm = document.querySelector('.login-form');
    const signupForm = document.getElementById('signupForm');
    
    if (formType === 'signup') {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    } else {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
    }
}

function handleSocialAuth(e) {
    const platform = e.currentTarget.classList.contains('google-btn') ? 'Google' : 'Apple';
    
    showNotification(`Connecting with ${platform}...`, 'info');
    
    // Simulate social auth
    setTimeout(() => {
        showNotification(`${platform} authentication is not implemented in this demo`, 'info');
    }, 1500);
}

function showAuthLoading() {
    const submitBtn = document.querySelector('.auth-submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');
    
    btnText.style.display = 'none';
    btnSpinner.style.display = 'inline-block';
    submitBtn.disabled = true;
}

function hideAuthLoading() {
    const submitBtn = document.querySelector('.auth-submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');
    
    btnText.style.display = 'inline-block';
    btnSpinner.style.display = 'none';
    submitBtn.disabled = false;
}

// ===== CART MANAGEMENT =====
function handleAddToCart(e) {
    e.preventDefault();
    
    const productCard = e.target.closest('.product-card, .product-info');
    const product = {
        id: Date.now(),
        name: productCard.querySelector('.product-title').textContent,
        price: parseFloat(productCard.querySelector('.current-price').textContent.replace('$', '')),
        image: productCard.querySelector('img').src,
        quantity: 1
    };
    
    // Add to cart
    cart.push(product);
    localStorage.setItem('eliteCart', JSON.stringify(cart));
    
    // Trigger cart update event
    document.dispatchEvent(new Event('cartUpdated'));
    
    showNotification(`Added ${product.name} to cart!`, 'success');
    
    // Add animation
    e.target.style.animation = 'bounce 0.5s ease';
    setTimeout(() => {
        e.target.style.animation = '';
    }, 500);
}

function updateCartCount() {
    const cartBadges = document.querySelectorAll('.cart-badge, .cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartBadges.forEach(badge => {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

// ===== WISHLIST FUNCTIONALITY =====
function toggleWishlist(e) {
    e.preventDefault();
    
    const productCard = e.target.closest('.product-card, .product-info');
    const productName = productCard.querySelector('.product-title').textContent;
    
    // Toggle wishlist state
    e.target.classList.toggle('active');
    
    if (e.target.classList.contains('active')) {
        showNotification(`Added ${productName} to wishlist!`, 'success');
        e.target.innerHTML = '❤️';
    } else {
        showNotification(`Removed ${productName} from wishlist`, 'info');
        e.target.innerHTML = '🤍';
    }
}

// ===== SEARCH FUNCTIONALITY =====
function handleSearch() {
    const searchInput = document.querySelector('.search-input');
    const query = searchInput.value.trim();
    
    if (!query) {
        showNotification('Please enter a search term', 'warning');
        return;
    }
    
    showNotification(`Searching for "${query}"...`, 'info');
    
    // Simulate search
    setTimeout(() => {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }, 1000);
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${getNotificationIcon(type)}</span>
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 16px 20px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
        font-family: var(--font-body);
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
}

function getNotificationIcon(type) {
    const icons = {
        'success': '✅',
        'error': '❌',
        'warning': '⚠️',
        'info': 'ℹ️'
    };
    return icons[type] || 'ℹ️';
}

function getNotificationColor(type) {
    const colors = {
        'success': '#27ae60',
        'error': '#e74c3c',
        'warning': '#f39c12',
        'info': '#3498db'
    };
    return colors[type] || '#3498db';
}

// ===== LOADING STATES =====
function showLoadingState() {
    const overlay = document.getElementById('loadingOverlay') || createLoadingOverlay();
    overlay.style.display = 'flex';
}

function hideLoadingState() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function createLoadingOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'loadingOverlay';
    overlay.innerHTML = `
        <div class="loading-spinner">
            <div class="spinner-icon">EB</div>
            <p>Loading...</p>
        </div>
    `;
    
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        color: white;
        text-align: center;
    `;
    
    document.body.appendChild(overlay);
    return overlay;
}

function showAuthLoading() {
    const submitBtn = document.querySelector('.auth-submit-btn');
    if (submitBtn) {
        const btnText = submitBtn.querySelector('.btn-text');
        const btnSpinner = submitBtn.querySelector('.btn-spinner');btnText.style.display = 'none';
        btnSpinner.style.display = 'inline-block';
        submitBtn.disabled = true;
    }
}

function hideAuthLoading() {
    const submitBtn = document.querySelector('.auth-submit-btn');
    if (submitBtn) {
        const btnText = submitBtn.querySelector('.btn-text');
        const btnSpinner = submitBtn.querySelector('.btn-spinner');
        
        btnText.style.display = 'inline-block';
        btnSpinner.style.display = 'none';
        submitBtn.disabled = false;
    }
}

// ===== GLOBAL CLICK HANDLER =====
function handleGlobalClicks(e) {
    // Handle quick view
    if (e.target.closest('.quick-view-btn')) {
        e.preventDefault();
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('.product-title').textContent;
        showNotification(`Quick view: ${productName}`, 'info');
    }
}

// ===== UTILITY FUNCTIONS =====
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

function debounce(func, wait) {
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

// ===== ANIMATION KEYFRAMES =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes bounce {
        0%, 20%, 60%, 100% { transform: scale(1); }
        40% { transform: scale(1.1); }
        80% { transform: scale(0.95); }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(-100%); opacity: 0; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showNotification('Something went wrong. Please try again.', 'error');
});

// Export for global access (if needed)
window.EliteBazaar = {
    cart,
    currentUser,
    showNotification,
    updateCartCount
};

console.log('🎯 EliteBazaar JavaScript loaded successfully!');