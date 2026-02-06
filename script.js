document.addEventListener('DOMContentLoaded', function() {
    console.log("Mobile navigation script initialized");
    
    // Get elements
    const hamburgerBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileOverlay = document.querySelector('.mobile-overlay');
    const mobileCloseBtn = document.querySelector('.mobile-close-btn');
    
    // Function to open mobile menu
    function openMobileMenu() {
        console.log("Opening mobile menu");
        
        if (mobileNav) {
            mobileNav.classList.add('active');
        }
        
        if (mobileOverlay) {
            mobileOverlay.classList.add('active');
        }
        
        if (hamburgerBtn) {
            hamburgerBtn.classList.add('active');
        }
        
        // Prevent body scrolling when menu is open
        document.body.style.overflow = 'hidden';
        document.body.classList.add('mobile-menu-open');
    }
    
    // Function to close mobile menu
    function closeMobileMenu() {
        console.log("Closing mobile menu");
        
        if (mobileNav) {
            mobileNav.classList.remove('active');
        }
        
        if (mobileOverlay) {
            mobileOverlay.classList.remove('active');
        }
        
        if (hamburgerBtn) {
            hamburgerBtn.classList.remove('active');
        }
        
        // Restore body scrolling
        document.body.style.overflow = '';
        document.body.classList.remove('mobile-menu-open');
    }
    
    // Toggle mobile menu function
    function toggleMobileMenu() {
        const isActive = mobileNav && mobileNav.classList.contains('active');
        
        if (isActive) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }
    
    // Add event listeners
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent event bubbling
            toggleMobileMenu();
        });
    }
    
    if (mobileCloseBtn) {
        mobileCloseBtn.addEventListener('click', closeMobileMenu);
    }
    
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileMenu);
    }
    
    // Close menu when clicking on mobile links (except logout and cart)
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (!this.classList.contains('logout-link') && !this.classList.contains('cart-link')) {
                setTimeout(closeMobileMenu, 300);
            }
        });
    });
    
    // Close menu with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Close menu on window resize (for desktop)
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && mobileNav && mobileNav.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Initialize cart count and user info
    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('vapeCart')) || [];
        const countSpan = document.getElementById('cart-count');
        const mobileCountSpan = document.getElementById('mobile-cart-count');
        
        if (countSpan) countSpan.innerText = cart.length;
        if (mobileCountSpan) mobileCountSpan.innerText = cart.length;
    }
    
    function updateUserInfo() {
        const user = localStorage.getItem('vapeUser');
        const desktopSlot = document.getElementById('user-slot');
        const mobileSlot = document.getElementById('mobile-user-slot');
        
        if (user) {
            // Desktop
            if (desktopSlot) {
                desktopSlot.innerHTML = `
                    <span style="color: var(--accent);">Hi, ${user}</span>
                    <span class="logout-btn" onclick="logout()">Logout</span>
                `;
            }
            
            // Mobile
            if (mobileSlot) {
                mobileSlot.innerHTML = `
                    <div class="mobile-user-info">
                        <div class="user-greeting">Hi, ${user}</div>
                        <a href="#" class="mobile-nav-link logout-link" onclick="logout()">
                            <svg class="mobile-nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                <polyline points="16 17 21 12 16 7"></polyline>
                                <line x1="21" y1="12" x2="9" y2="12"></line>
                            </svg>
                            <span>Logout</span>
                        </a>
                    </div>
                `;
            }
        }
    }
    
    // Global logout function
    window.logout = function() {
        localStorage.removeItem('vapeUser');
        window.location.reload();
    }
    
    // Global add to cart function with improved feedback
    window.addToCart = function(productName) {
        let cart = JSON.parse(localStorage.getItem('vapeCart')) || [];
        cart.push(productName);
        localStorage.setItem('vapeCart', JSON.stringify(cart));
        updateCartCount();
        
        // Show custom notification instead of alert
        showNotification(`${productName} added to cart!`, 'success');
        
        // Visual feedback on button
        const btn = event.target;
        const originalText = btn.innerText;
        const originalBg = btn.style.background;
        const originalColor = btn.style.color;
        
        btn.innerText = "✓ Added!";
        btn.style.background = "#22c55e";
        btn.style.color = "white";
        
        // Reset button after 1.5 seconds
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = originalBg;
            btn.style.color = originalColor;
        }, 1500);
    }
    
    // Function to show custom notification
    function showNotification(message, type = 'info') {
        // Remove any existing notifications
        const existingNotification = document.querySelector('.custom-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `custom-notification ${type}`;
        
        // Set notification content
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</span>
                <span class="notification-message">${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#dc2626' : '#2563eb'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            max-width: 400px;
            animation: slideIn 0.3s ease-out;
            font-family: 'Inter', sans-serif;
        `;
        
        // Add close button styles
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            margin-left: 15px;
            opacity: 0.8;
        `;
        
        // Add content styles
        const content = notification.querySelector('.notification-content');
        content.style.cssText = `
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        // Add icon styles
        const icon = notification.querySelector('.notification-icon');
        icon.style.cssText = `
            font-weight: bold;
            font-size: 16px;
        `;
        
        // Add message styles
        const msg = notification.querySelector('.notification-message');
        msg.style.cssText = `
            font-size: 14px;
            font-weight: 500;
        `;
        
        // Add animation keyframes
        if (!document.getElementById('notification-styles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'notification-styles';
            styleSheet.textContent = `
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
                .custom-notification {
                    transition: all 0.3s ease;
                }
            `;
            document.head.appendChild(styleSheet);
        }
        
        // Add to document
        document.body.appendChild(notification);
        
        // Close button event
        closeBtn.addEventListener('click', function() {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease-out';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 3000);
    }
    
    // Enhanced remove item function without confirmation popup
    window.removeItem = function(item) {
        let cart = JSON.parse(localStorage.getItem('vapeCart')) || [];
        const index = cart.indexOf(item);
        
        if (index > -1) {
            cart.splice(index, 1);
            localStorage.setItem('vapeCart', JSON.stringify(cart));
            
            // Show notification for removed item
            showNotification(`${item} removed from cart`, 'info');
            
            // Update cart display
            if (typeof renderCart === 'function') {
                renderCart();
            }
            
            updateCartCount();
        }
    }
    
    // Enhanced clear cart function with custom confirmation
    window.clearCart = function() {
        const cart = JSON.parse(localStorage.getItem('vapeCart')) || [];
        
        if (cart.length === 0) {
            showNotification('Your cart is already empty', 'info');
            return;
        }
        
        // Create custom confirmation modal
        const modal = document.createElement('div');
        modal.id = 'confirm-clear-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease-out;
        `;
        
        modal.innerHTML = `
            <div class="modal-content" style="
                background: var(--card, #121824);
                padding: 30px;
                border-radius: 16px;
                max-width: 400px;
                width: 90%;
                border: 1px solid #1b2233;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                animation: slideUp 0.3s ease-out;
            ">
                <h3 style="margin: 0 0 15px 0; color: var(--text);">Clear Cart</h3>
                <p style="color: var(--muted); margin-bottom: 25px; line-height: 1.5;">
                    Are you sure you want to remove all items from your cart?<br>
                    <small style="color: #9ca3af;">(${cart.length} item${cart.length !== 1 ? 's' : ''} will be removed)</small>
                </p>
                <div style="display: flex; gap: 12px; justify-content: flex-end;">
                    <button id="cancel-clear" style="
                        background: #374151;
                        color: var(--text);
                        border: 1px solid #4b5563;
                        padding: 10px 20px;
                        border-radius: 8px;
                        cursor: pointer;
                        font-weight: 600;
                    ">Cancel</button>
                    <button id="confirm-clear" style="
                        background: var(--brand, #dc2626);
                        color: white;
                        border: none;
                        padding: 10px 20px;
                        border-radius: 8px;
                        cursor: pointer;
                        font-weight: 600;
                    ">Clear Cart</button>
                </div>
            </div>
        `;
        
        // Add animation styles
        if (!document.getElementById('modal-styles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'modal-styles';
            styleSheet.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from {
                        transform: translateY(20px);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(styleSheet);
        }
        
        document.body.appendChild(modal);
        
        // Add event listeners for buttons
        document.getElementById('cancel-clear').addEventListener('click', function() {
            modal.style.animation = 'fadeIn 0.3s ease-out reverse';
            setTimeout(() => {
                modal.remove();
            }, 300);
        });
        
        document.getElementById('confirm-clear').addEventListener('click', function() {
            localStorage.removeItem('vapeCart');
            
            // Show notification
            showNotification('Cart cleared successfully', 'success');
            
            // Update cart display
            if (typeof renderCart === 'function') {
                renderCart();
            }
            
            updateCartCount();
            
            // Close modal
            modal.remove();
        });
        
        // Close modal when clicking outside
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        // Close with Escape key
        const handleEscape = function(e) {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }
    
    // Initialize on page load
    updateCartCount();
    updateUserInfo();
    
    console.log("Mobile navigation setup complete");
});