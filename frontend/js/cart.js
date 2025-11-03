// Cart page functionality

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    displayCartItems();
    updateCartSummary();
});

// Display cart items
function displayCartItems() {
    const container = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <a href="products.html" class="cta-btn">Shop Now</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-price">${formatPrice(item.price)}</p>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="changeQuantity('${item.id}', ${item.quantity - 1})">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="changeQuantity('${item.id}', ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-btn" onclick="removeItem('${item.id}')">Remove</button>
            </div>
        </div>
    `).join('');
}

// Change item quantity
function changeQuantity(itemId, newQuantity) {
    if (newQuantity <= 0) {
        removeItem(itemId);
        return;
    }
    
    updateCartQuantity(itemId, newQuantity);
    displayCartItems();
    updateCartSummary();
}

// Remove item from cart
function removeItem(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        removeFromCart(itemId);
        displayCartItems();
        updateCartSummary();
        showToast(`${item.name} removed from cart`);
    }
}

// Update cart summary
function updateCartSummary() {
    const subtotal = getCartTotal();
    const shipping = subtotal > 0 ? 9.99 : 0;
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = formatPrice(subtotal);
    document.getElementById('total').textContent = formatPrice(total);
    
    // Disable checkout button if cart is empty
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
        if (cart.length === 0) {
            checkoutBtn.textContent = 'Cart is Empty';
        } else {
            checkoutBtn.textContent = 'Proceed to Checkout';
        }
    }
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    
    if (!isAuthenticated()) {
        showToast('Please login to checkout', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
        return;
    }
    
    window.location.href = 'checkout.html';
}