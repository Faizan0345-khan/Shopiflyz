// ========== SLIDESHOW FUNCTIONALITY ==========
let slideIndex = 0;
let slides = [];
let dots = [];
let autoSlideInterval;

function initSlideshow() {
    slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.dots-container');
    
    if (!slides.length || !dotsContainer) return;
    
    dotsContainer.innerHTML = '';
    for (let i = 0; i < slides.length; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        dot.setAttribute('data-index', i);
        dot.addEventListener('click', function() {
            currentSlide(parseInt(this.getAttribute('data-index')));
        });
        dotsContainer.appendChild(dot);
    }
    
    dots = document.querySelectorAll('.dot');
    
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    
    if (prevBtn) prevBtn.addEventListener('click', () => changeSlide(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => changeSlide(1));
    
    showSlide(0);
    startAutoSlide();
    
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (slideshowContainer) {
        slideshowContainer.addEventListener('mouseenter', pauseAutoSlide);
        slideshowContainer.addEventListener('mouseleave', startAutoSlide);
    }
}

function showSlide(n) {
    if (!slides.length) return;
    
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;
    if (n >= 0 && n < slides.length) slideIndex = n;
    
    slides.forEach(slide => slide.classList.remove('active'));
    if (dots.length) dots.forEach(dot => dot.classList.remove('active-dot'));
    
    slides[slideIndex].classList.add('active');
    if (dots[slideIndex]) dots[slideIndex].classList.add('active-dot');
}

function changeSlide(direction) {
    showSlide(slideIndex + direction);
    resetAutoSlide();
}

function currentSlide(index) {
    showSlide(index);
    resetAutoSlide();
}

function startAutoSlide() {
    if (autoSlideInterval) clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(() => {
        showSlide(slideIndex + 1);
    }, 5000);
}

function pauseAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
    }
}

function resetAutoSlide() {
    pauseAutoSlide();
    startAutoSlide();
}

// ========== CART FUNCTIONALITY ==========
let discountApplied = false;
let discountAmount = 45.50;

function setupCartModal() {
    const modal = document.getElementById('cartModal');
    const cartIcon = document.getElementById('cartIcon');
    const closeBtn = document.querySelector('.close-modal');
    const closeLink = document.getElementById('closeCartLink');
    
    if (!modal) return;
    
    function openModal() {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        updateCartSummary();
    }
    
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    if (cartIcon) cartIcon.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (closeLink) closeLink.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal();
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') closeModal();
    });
}

function setupQuantityButtons() {
    document.querySelectorAll('.qty-plus').forEach(btn => {
        btn.addEventListener('click', function() {
            const qtySpan = this.closest('.quantity-selector').querySelector('.qty-num');
            let qty = parseInt(qtySpan.textContent);
            qtySpan.textContent = qty + 1;
            updateCartSummary();
        });
    });
    
    document.querySelectorAll('.qty-minus').forEach(btn => {
        btn.addEventListener('click', function() {
            const qtySpan = this.closest('.quantity-selector').querySelector('.qty-num');
            let qty = parseInt(qtySpan.textContent);
            if (qty > 1) {
                qtySpan.textContent = qty - 1;
                updateCartSummary();
            }
        });
    });
}

function updateCartSummary() {
    let subtotal = 0;
    let totalItems = 0;
    
    document.querySelectorAll('.cart-item').forEach(item => {
        const priceText = item.querySelector('.cart-price').textContent;
        const price = parseFloat(priceText.replace('$', ''));
        const qty = parseInt(item.querySelector('.qty-num').textContent);
        subtotal += price * qty;
        totalItems += qty;
    });
    
    const discount = discountApplied ? discountAmount : 0;
    const total = subtotal - discount;
    
    const cartHeader = document.querySelector('.cart-header h2');
    if (cartHeader) cartHeader.innerHTML = `🛒 My Cart (${totalItems})`;
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) checkoutBtn.innerHTML = `Checkout (${totalItems}) →`;
    
    const subtotalElement = document.getElementById('subtotal');
    const discountElement = document.getElementById('discount');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (discountElement) discountElement.textContent = discountApplied ? `-$${discount.toFixed(2)}` : `$0.00`;
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
}

function setupCoupon() {
    const applyBtn = document.getElementById('applyCouponBtn');
    const couponInput = document.getElementById('couponInput');
    
    function showMessage(msg, isError = false) {
        const existing = document.querySelector('.coupon-message');
        if (existing) existing.remove();
        
        const msgDiv = document.createElement('div');
        msgDiv.className = 'coupon-message';
        msgDiv.textContent = msg;
        msgDiv.style.marginTop = '10px';
        msgDiv.style.padding = '10px';
        msgDiv.style.borderRadius = '10px';
        msgDiv.style.fontSize = '0.9rem';
        
        if (isError) {
            msgDiv.style.backgroundColor = '#f8d7da';
            msgDiv.style.color = '#721c24';
        } else {
            msgDiv.style.backgroundColor = '#d4edda';
            msgDiv.style.color = '#155724';
        }
        
        const couponDiv = document.querySelector('.coupon');
        if (couponDiv) couponDiv.parentNode.insertBefore(msgDiv, couponDiv.nextSibling);
        setTimeout(() => msgDiv.remove(), 3000);
    }
    
    if (applyBtn) {
        applyBtn.addEventListener('click', function() {
            const code = couponInput.value.trim().toUpperCase();
            
            if (code === 'SAVE10' || code === 'DISCOUNT') {
                if (!discountApplied) {
                    discountApplied = true;
                    showMessage('Coupon applied! You saved $45.50', false);
                } else {
                    showMessage('Coupon already applied!', true);
                }
            } else if (code === '') {
                showMessage('Please enter a coupon code', true);
            } else {
                showMessage('Invalid coupon code. Try SAVE10', true);
            }
            updateCartSummary();
            couponInput.value = '';
        });
    }
}

function setupCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            let totalItems = 0;
            document.querySelectorAll('.cart-item').forEach(item => {
                totalItems += parseInt(item.querySelector('.qty-num').textContent);
            });
            const total = document.getElementById('total').textContent;
            alert(`✨ Order Placed! ✨\n\nItems: ${totalItems}\nTotal: ${total}\n\nThank you for shopping at NovaShop!`);
            
            const modal = document.getElementById('cartModal');
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
}

// ========== INITIALIZE EVERYTHING ==========
document.addEventListener('DOMContentLoaded', function() {
    initSlideshow();
    setupCartModal();
    setupQuantityButtons();
    setupCoupon();
    setupCheckout();
});



 // Slide-out Menu Functionality
  document.addEventListener('DOMContentLoaded', function() {
    const menuIconBtn = document.getElementById('menuIconBtn');
    const slideMenu = document.getElementById('slideMenu');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const menuOverlay = document.getElementById('menuOverlay');
    
    function openMenu() {
      slideMenu.classList.add('open');
      menuOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    
    function closeMenu() {
      slideMenu.classList.remove('open');
      menuOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
    
    if (menuIconBtn) {
      menuIconBtn.addEventListener('click', openMenu);
    }
    
    if (closeMenuBtn) {
      closeMenuBtn.addEventListener('click', closeMenu);
    }
    
    if (menuOverlay) {
      menuOverlay.addEventListener('click', closeMenu);
    }
    
    // Close menu when a menu item is clicked
    const menuItems = document.querySelectorAll('.slide-menu li');
    menuItems.forEach(item => {
      item.addEventListener('click', function() {
        closeMenu();
        // Update active state
        menuItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
      });
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && slideMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  });