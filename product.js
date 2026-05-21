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
    
    if (menuIconBtn) menuIconBtn.addEventListener('click', openMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
    if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);
    
    const menuItems = document.querySelectorAll('.slide-menu li');
    menuItems.forEach(item => {
      item.addEventListener('click', function() {
        closeMenu();
        menuItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
      });
    });
    
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && slideMenu.classList.contains('open')) closeMenu();
    });
  });

  // Product Gallery Thumbnail Switcher
  const thumbnails = document.querySelectorAll('.thumbnail');
  const mainImage = document.getElementById('mainImage');
  
  if (thumbnails.length && mainImage) {
    thumbnails.forEach(thumb => {
      thumb.addEventListener('click', function() {
        thumbnails.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        const newSrc = this.getAttribute('data-img');
        if (newSrc) {
          mainImage.src = newSrc;
        }
      });
    });
  }

  // Quantity Selector
  let quantity = 1;
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');
  const productQty = document.getElementById('productQty');
  
  if (qtyMinus && qtyPlus && productQty) {
    qtyMinus.addEventListener('click', () => {
      if (quantity > 1) {
        quantity--;
        productQty.textContent = quantity;
      }
    });
    
    qtyPlus.addEventListener('click', () => {
      quantity++;
      productQty.textContent = quantity;
    });
  }

  // Add to Cart Modal
  const addToCartBtn = document.getElementById('addToCartBtn');
  const cartModal = document.getElementById('cartModal');
  const closeCartModalBtn = document.getElementById('closeCartModalBtn');
  
  function openCartModal() {
    if (cartModal) {
      cartModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  }
  
  function closeCartModal() {
    if (cartModal) {
      cartModal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  }
  
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', openCartModal);
  }
  
  if (closeCartModalBtn) {
    closeCartModalBtn.addEventListener('click', closeCartModal);
  }
  
  // Close modal when clicking outside
  window.addEventListener('click', function(e) {
    if (e.target === cartModal) closeCartModal();
  });
  
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && cartModal && cartModal.style.display === 'flex') closeCartModal();
  });
  
  // Cart icon click handler
  const cartIcon = document.getElementById('cartIcon');
  if (cartIcon) {
    cartIcon.addEventListener('click', function() {
      window.location.href = 'index.html';
    });
  }