// Order confirmation page functionality

// Initialize order confirmation page
document.addEventListener('DOMContentLoaded', function() {
    const orderId = getUrlParameter('orderId');
    
    if (orderId) {
        loadOrderDetails(orderId);
    } else {
        showOrderNotFound();
    }
});

// Load order details
async function loadOrderDetails(orderId) {
    try {
        const response = await authenticatedFetch(`${API_BASE}/orders/${orderId}`);
        
        if (!response.ok) {
            throw new Error('Order not found');
        }
        
        const order = await response.json();
        displayOrderDetails(order);
        
    } catch (error) {
        console.error('Error loading order:', error);
        showOrderNotFound();
    }
}

// Display order details
function displayOrderDetails(order) {
    const container = document.getElementById('order-details');
    
    const orderDate = new Date(order.createdAt).toLocaleDateString();
    const statusClass = order.status.toLowerCase();
    
    container.innerHTML = `
        <div class="order-summary-card">
            <h3>Order Details</h3>
            <div class="order-info">
                <p><strong>Order ID:</strong> ${order._id}</p>
                <p><strong>Order Date:</strong> ${orderDate}</p>
                <p><strong>Status:</strong> <span class="order-status ${statusClass}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></p>
                <p><strong>Total Amount:</strong> ${formatPrice(order.totalAmount)}</p>
            </div>
            
            <div class="order-items">
                <h4>Items Ordered</h4>
                ${order.items.map(item => `
                    <div class="order-item">
                        <div class="item-info">
                            <span class="item-name">${item.product.name}</span>
                            <span class="item-quantity">Qty: ${item.quantity}</span>
                        </div>
                        <span class="item-price">${formatPrice(item.price * item.quantity)}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="shipping-info">
                <h4>Shipping Address</h4>
                <div class="address">
                    <p>${order.shippingAddress.fullName}</p>
                    <p>${order.shippingAddress.address}</p>
                    <p>${order.shippingAddress.city}, ${order.shippingAddress.postalCode}</p>
                    <p>${order.shippingAddress.country}</p>
                </div>
            </div>
            
            <div class="payment-info">
                <h4>Payment Method</h4>
                <p>${formatPaymentMethod(order.paymentMethod)}</p>
            </div>
        </div>
    `;
}

// Show order not found message
function showOrderNotFound() {
    const container = document.getElementById('order-details');
    container.innerHTML = `
        <div class="error-state">
            <h3>Order Not Found</h3>
            <p>We couldn't find the order you're looking for.</p>
            <a href="profile.html" class="btn-primary">View All Orders</a>
        </div>
    `;
}

// Format payment method for display
function formatPaymentMethod(method) {
    const methods = {
        'credit-card': 'Credit Card',
        'paypal': 'PayPal',
        'bank-transfer': 'Bank Transfer'
    };
    return methods[method] || method;
}

// Add CSS for order confirmation styling
const style = document.createElement('style');
style.textContent = `
    .order-summary-card {
        background: #f8f9fa;
        padding: 30px;
        border-radius: 12px;
        margin-bottom: 30px;
    }
    
    .order-summary-card h3 {
        margin-bottom: 20px;
        color: #1f2937;
        border-bottom: 2px solid #e5e7eb;
        padding-bottom: 10px;
    }
    
    .order-summary-card h4 {
        margin: 25px 0 15px 0;
        color: #374151;
        font-size: 1.1rem;
    }
    
    .order-info p {
        margin-bottom: 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .order-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 0;
        border-bottom: 1px solid #e5e7eb;
    }
    
    .item-info {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }
    
    .item-name {
        font-weight: 600;
        color: #1f2937;
    }
    
    .item-quantity {
        color: #6b7280;
        font-size: 0.9rem;
    }
    
    .item-price {
        font-weight: 600;
        color: #2563eb;
    }
    
    .address p {
        margin-bottom: 5px;
        color: #374151;
    }
    
    .error-state {
        text-align: center;
        padding: 60px 20px;
    }
    
    .error-state h3 {
        color: #ef4444;
        margin-bottom: 15px;
    }
    
    .error-state p {
        color: #6b7280;
        margin-bottom: 30px;
    }
`;
document.head.appendChild(style);