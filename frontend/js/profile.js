// Profile page functionality

// Load user profile data
function loadUserProfile() {
    const user = authModule.getCurrentUser();
    const userDetailsContainer = document.getElementById('user-details');
    
    if (!user) {
        userDetailsContainer.innerHTML = '<p>No user data found</p>';
        return;
    }
    
    const joinDate = new Date(user.joinDate).toLocaleDateString();
    
    userDetailsContainer.innerHTML = `
        <div class="user-detail">
            <strong>👤 Name:</strong> ${user.name}
        </div>
        <div class="user-detail">
            <strong>📧 Email:</strong> ${user.email}
        </div>
        <div class="user-detail">
            <strong>📅 Member Since:</strong> ${joinDate}
        </div>
        <div class="user-detail">
            <strong>🆔 User ID:</strong> #${user.id}
        </div>
    `;
}

// Load order history (mock data for demo)
function loadOrderHistory() {
    const ordersContainer = document.getElementById('orders-list');
    
    // Mock order data
    const mockOrders = [
        {
            id: 'ORD-001',
            date: '2024-01-15',
            total: 299.97,
            status: 'delivered',
            items: ['iPhone 15 Pro', 'Wireless Headphones']
        },
        {
            id: 'ORD-002',
            date: '2024-01-10',
            total: 89.99,
            status: 'shipped',
            items: ['Running Sneakers']
        },
        {
            id: 'ORD-003',
            date: '2024-01-05',
            total: 149.98,
            status: 'processing',
            items: ['MacBook Air M2', 'Smart Watch']
        }
    ];
    
    if (mockOrders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="empty-state">
                <h3>No Orders Yet</h3>
                <p>Start shopping to see your order history here!</p>
                <a href="products.html" class="btn-primary">Browse Products</a>
            </div>
        `;
        return;
    }
    
    ordersContainer.innerHTML = mockOrders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-id">Order ${order.id}</div>
                <div class="order-status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</div>
            </div>
            <div class="order-details">
                <p><strong>Date:</strong> ${new Date(order.date).toLocaleDateString()}</p>
                <p><strong>Items:</strong> ${order.items.join(', ')}</p>
                <p class="order-total">Total: $${order.total.toFixed(2)}</p>
            </div>
            <div class="order-actions">
                <button class="btn-secondary" onclick="viewOrder('${order.id}')">View Details</button>
                ${order.status === 'delivered' ? '<button class="btn-secondary" onclick="reorder(\'' + order.id + '\')">Reorder</button>' : ''}
            </div>
        </div>
    `).join('');
}

// Edit profile function
function editProfile() {
    showToast('Profile editing feature coming soon!', 'success');
}

// Change password function
function changePassword() {
    showToast('Password change feature coming soon!', 'success');
}

// View order details
function viewOrder(orderId) {
    showToast(`Viewing order ${orderId} - Feature coming soon!`, 'success');
}

// Reorder function
function reorder(orderId) {
    showToast(`Reordering items from ${orderId} - Feature coming soon!`, 'success');
}

// Initialize profile page
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is authenticated
    if (!authModule.isAuthenticated()) {
        showToast('Please login to view your profile', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return;
    }
    
    // Load user data
    loadUserProfile();
    loadOrderHistory();
});