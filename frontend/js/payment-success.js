// Payment success page functionality

// Load order details
function loadOrderDetails() {
    const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));
    
    if (!lastOrder) {
        // Redirect if no order data
        showToast('No order found. Redirecting to home...', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        return;
    }
    
    // Update order details
    document.getElementById('payment-method').textContent = lastOrder.paymentMethod;
    document.getElementById('transaction-id').textContent = lastOrder.transactionId;
    document.getElementById('payment-date').textContent = lastOrder.date;
    document.getElementById('amount-paid').textContent = lastOrder.amount;
    
    // Display order items
    const orderDetailsContainer = document.getElementById('order-details');
    orderDetailsContainer.innerHTML = `
        <h3>📦 Order Details</h3>
        <div class="order-summary-card">
            <div class="order-header">
                <div class="order-number">Order #${lastOrder.orderId}</div>
                <div class="order-date">${lastOrder.date}</div>
            </div>
            <div class="order-items-list">
                ${lastOrder.items.map(item => `
                    <div class="success-order-item">
                        <div class="item-info">
                            <span class="item-name">${item.name}</span>
                            <span class="item-quantity">Qty: ${item.quantity}</span>
                        </div>
                        <span class="item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="shipping-info">
                <h4>📍 Shipping Address</h4>
                <p>
                    ${lastOrder.shipping.fullName}<br>
                    ${lastOrder.shipping.address}<br>
                    ${lastOrder.shipping.city}, ${lastOrder.shipping.postalCode}<br>
                    ${lastOrder.shipping.country}
                </p>
            </div>
        </div>
    `;
}

// Download receipt
function downloadReceipt() {
    const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));
    
    if (!lastOrder) {
        showToast('No order data found', 'error');
        return;
    }
    
    // Create receipt content
    const receiptContent = `
        MODERNSHOP RECEIPT
        ==================
        
        Order #: ${lastOrder.orderId}
        Date: ${lastOrder.date}
        Transaction ID: ${lastOrder.transactionId}
        
        ITEMS:
        ${lastOrder.items.map(item => 
            `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
        ).join('\n')}
        
        PAYMENT:
        Method: ${lastOrder.paymentMethod}
        Total: ${lastOrder.amount}
        
        SHIPPING ADDRESS:
        ${lastOrder.shipping.fullName}
        ${lastOrder.shipping.address}
        ${lastOrder.shipping.city}, ${lastOrder.shipping.postalCode}
        ${lastOrder.shipping.country}
        
        Thank you for shopping with ModernShop!
        
        Customer Service: +1 (555) 123-4567
        Email: support@modernshop.com
    `;
    
    // Create and download file
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ModernShop-Receipt-${lastOrder.orderId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showToast('Receipt downloaded successfully!', 'success');
}

// Initialize success page
document.addEventListener('DOMContentLoaded', function() {
    // Load order details
    loadOrderDetails();
    
    // Add animation to checkmark
    setTimeout(() => {
        const checkmark = document.querySelector('.checkmark');
        if (checkmark) {
            checkmark.style.animation = 'checkmark-appear 0.8s ease-in-out';
        }
    }, 500);
    
    // Clear order data after 5 minutes (optional)
    setTimeout(() => {
        localStorage.removeItem('lastOrder');
    }, 300000); // 5 minutes
});