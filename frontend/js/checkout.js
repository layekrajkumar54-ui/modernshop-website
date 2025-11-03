// Checkout page functionality

// Load checkout data
function loadCheckoutData() {
    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    const orderItemsContainer = document.getElementById('order-items');
    const subtotalElement = document.getElementById('checkout-subtotal');
    const totalElement = document.getElementById('checkout-total');
    
    if (cartItems.length === 0) {
        orderItemsContainer.innerHTML = '<p>No items in cart</p>';
        return;
    }
    
    // Display cart items
    orderItemsContainer.innerHTML = cartItems.map(item => `
        <div class="order-item">
            <div class="order-item-info">
                <div class="order-item-name">${item.name}</div>
                <div class="order-item-quantity">Qty: ${item.quantity}</div>
            </div>
            <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');
    
    // Calculate totals
    const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal >= 50 ? 0 : 9.99;
    const total = subtotal + shipping;
    
    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    totalElement.textContent = `$${total.toFixed(2)}`;
    
    // Update shipping display
    const shippingRow = document.querySelector('.summary-row:nth-child(2) span:last-child');
    if (shippingRow) {
        shippingRow.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    }
}

// Select payment method
function selectPayment(method) {
    // Update radio button
    document.getElementById(method).checked = true;
    
    // Update visual selection
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('selected');
    });
    document.querySelector(`#${method}`).closest('.payment-method').classList.add('selected');
    
    // Show/hide payment details
    const paymentDetails = document.getElementById('payment-details');
    const cardForm = document.getElementById('card-form');
    
    if (method === 'credit-card') {
        paymentDetails.style.display = 'block';
        cardForm.style.display = 'block';
    } else {
        paymentDetails.style.display = 'none';
        cardForm.style.display = 'none';
    }
}

// Format card number input
function formatCardNumber(input) {
    let value = input.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    input.value = formattedValue;
}

// Format expiry date input
function formatExpiry(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value;
}

// Show terms modal
function showTerms() {
    showToast('Terms & Conditions modal would open here', 'success');
}

// Show privacy policy modal
function showPrivacy() {
    showToast('Privacy Policy modal would open here', 'success');
}

// Process order
async function processOrder(event) {
    event.preventDefault();
    
    const submitBtn = event.target.querySelector('.place-order-btn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '⏳ Processing Payment...';
    submitBtn.disabled = true;
    
    try {
        // Validate form
        const termsAgreed = document.getElementById('terms-agree').checked;
        if (!termsAgreed) {
            throw new Error('Please agree to the Terms & Conditions');
        }
        
        // Get form data
        const formData = new FormData(event.target);
        const orderData = {
            shipping: {
                fullName: formData.get('fullName') || document.getElementById('fullName').value,
                address: formData.get('address') || document.getElementById('address').value,
                city: formData.get('city') || document.getElementById('city').value,
                postalCode: formData.get('postalCode') || document.getElementById('postalCode').value,
                country: formData.get('country') || document.getElementById('country').value
            },
            payment: {
                method: document.querySelector('input[name="payment"]:checked').value,
                cardNumber: document.getElementById('card-number')?.value,
                cardName: document.getElementById('card-name')?.value
            },
            items: JSON.parse(localStorage.getItem('cart')) || [],
            total: document.getElementById('checkout-total').textContent
        };
        
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Store order data for success page
        const orderResult = {
            orderId: 'ORD-' + Date.now(),
            transactionId: 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
            paymentMethod: getPaymentMethodName(orderData.payment.method),
            amount: orderData.total,
            date: new Date().toLocaleDateString(),
            items: orderData.items,
            shipping: orderData.shipping
        };
        
        localStorage.setItem('lastOrder', JSON.stringify(orderResult));
        
        // Clear cart
        localStorage.removeItem('cart');
        updateCartCount();
        
        // Show success message
        showToast('Payment successful! Redirecting...', 'success');
        
        // Redirect to success page
        setTimeout(() => {
            window.location.href = 'payment-success.html';
        }, 1500);
        
    } catch (error) {
        console.error('Payment error:', error);
        showToast(error.message, 'error');
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Get payment method display name
function getPaymentMethodName(method) {
    const methods = {
        'credit-card': 'Credit Card',
        'paypal': 'PayPal',
        'apple-pay': 'Apple Pay',
        'google-pay': 'Google Pay'
    };
    return methods[method] || 'Credit Card';
}

// Initialize checkout page
document.addEventListener('DOMContentLoaded', function() {
    // Load checkout data
    loadCheckoutData();
    
    // Add input formatters
    const cardNumberInput = document.getElementById('card-number');
    const expiryInput = document.getElementById('expiry');
    
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function() {
            formatCardNumber(this);
        });
    }
    
    if (expiryInput) {
        expiryInput.addEventListener('input', function() {
            formatExpiry(this);
        });
    }
    
    // Set default payment method
    selectPayment('credit-card');
    
    // Check if cart is empty
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        showToast('Your cart is empty. Redirecting to products...', 'error');
        setTimeout(() => {
            window.location.href = 'products.html';
        }, 2000);
    }
});