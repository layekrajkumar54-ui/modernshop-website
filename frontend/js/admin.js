// Admin dashboard functionality

// Initialize admin page
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is admin
    if (!isAuthenticated()) {
        showToast('Please login to access admin panel', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }

    const user = authModule.getCurrentUser();
    if (!user.isAdmin) {
        showToast('Admin access required', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        return;
    }

    loadAdminProducts();
    loadAdminOrders();
});

// Tab switching
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    event.target.classList.add('active');
}

// Add new product
async function addProduct(event) {
    event.preventDefault();
    
    const productData = {
        name: document.getElementById('product-name').value.trim(),
        price: parseFloat(document.getElementById('product-price').value),
        category: document.getElementById('product-category').value,
        stock: parseInt(document.getElementById('product-stock').value),
        image: document.getElementById('product-image').value.trim(),
        description: document.getElementById('product-description').value.trim(),
        featured: document.getElementById('product-featured').checked
    };
    
    // Validate data
    if (!productData.name || !productData.price || !productData.category || 
        !productData.stock || !productData.image || !productData.description) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    try {
        const submitBtn = event.target.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Adding Product...';
        
        const response = await authenticatedFetch(`${API_BASE}/products`, {
            method: 'POST',
            body: JSON.stringify(productData)
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to add product');
        }
        
        showToast('Product added successfully!');
        
        // Reset form
        event.target.reset();
        
        // Reload products list
        loadAdminProducts();
        
    } catch (error) {
        console.error('Error adding product:', error);
        showToast(error.message, 'error');
    } finally {
        const submitBtn = event.target.querySelector('button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Add Product';
    }
}

// Load products for admin
async function loadAdminProducts() {
    try {
        const products = await fetchProducts();
        displayAdminProducts(products);
    } catch (error) {
        console.error('Error loading admin products:', error);
        document.getElementById('admin-products-list').innerHTML = 
            '<div class="error-state">Failed to load products</div>';
    }
}

// Display products in admin panel
function displayAdminProducts(products) {
    const container = document.getElementById('admin-products-list');
    
    if (products.length === 0) {
        container.innerHTML = '<div class="empty-state">No products found</div>';
        return;
    }
    
    container.innerHTML = `
        <div class="admin-table">
            <div class="table-header">
                <span>Image</span>
                <span>Name</span>
                <span>Category</span>
                <span>Price</span>
                <span>Stock</span>
                <span>Featured</span>
                <span>Actions</span>
            </div>
            ${products.map(product => `
                <div class="table-row">
                    <img src="${product.image}" alt="${product.name}" class="admin-product-image">
                    <span class="product-name">${product.name}</span>
                    <span>${product.category}</span>
                    <span>${formatPrice(product.price)}</span>
                    <span>${product.stock}</span>
                    <span>${product.featured ? '✓' : '✗'}</span>
                    <div class="admin-actions">
                        <button class="btn-edit" onclick="editProduct('${product._id}')">Edit</button>
                        <button class="btn-delete" onclick="deleteProduct('${product._id}')">Delete</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Load orders for admin
async function loadAdminOrders() {
    try {
        // Note: This would need a new API endpoint for admin to view all orders
        // For now, we'll show a placeholder
        document.getElementById('admin-orders-list').innerHTML = `
            <div class="admin-info">
                <p>Order management functionality would require additional API endpoints.</p>
                <p>This is a placeholder for the admin orders view.</p>
            </div>
        `;
    } catch (error) {
        console.error('Error loading admin orders:', error);
    }
}

// Edit product (placeholder)
function editProduct(productId) {
    showToast('Edit functionality would be implemented here', 'info');
}

// Delete product (placeholder)
function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        showToast('Delete functionality would be implemented here', 'info');
    }
}

// Add CSS for admin styling
const style = document.createElement('style');
style.textContent = `
    .admin-page {
        margin-top: 70px;
        padding: 40px 0;
        min-height: calc(100vh - 70px);
    }
    
    .admin-page h1 {
        text-align: center;
        font-size: 2.5rem;
        margin-bottom: 40px;
        color: #1f2937;
    }
    
    .admin-tabs {
        display: flex;
        justify-content: center;
        margin-bottom: 40px;
        border-bottom: 2px solid #e5e7eb;
    }
    
    .admin-tabs .tab-btn {
        background: none;
        border: none;
        padding: 15px 30px;
        cursor: pointer;
        font-weight: 600;
        color: #6b7280;
        border-bottom: 2px solid transparent;
        transition: all 0.3s;
    }
    
    .admin-tabs .tab-btn.active {
        color: #2563eb;
        border-bottom-color: #2563eb;
    }
    
    .tab-content {
        display: none;
    }
    
    .tab-content.active {
        display: block;
    }
    
    .admin-section {
        background: white;
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        margin-bottom: 30px;
    }
    
    .admin-section h3 {
        margin-bottom: 20px;
        color: #1f2937;
        border-bottom: 2px solid #e5e7eb;
        padding-bottom: 10px;
    }
    
    .admin-btn {
        background: #2563eb;
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.3s;
    }
    
    .admin-btn:hover {
        background: #1d4ed8;
    }
    
    .admin-table {
        display: grid;
        gap: 10px;
    }
    
    .table-header {
        display: grid;
        grid-template-columns: 60px 2fr 1fr 1fr 1fr 1fr 1fr;
        gap: 15px;
        padding: 15px;
        background: #f8f9fa;
        border-radius: 8px;
        font-weight: 600;
        color: #1f2937;
    }
    
    .table-row {
        display: grid;
        grid-template-columns: 60px 2fr 1fr 1fr 1fr 1fr 1fr;
        gap: 15px;
        padding: 15px;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        align-items: center;
    }
    
    .admin-product-image {
        width: 50px;
        height: 50px;
        object-fit: cover;
        border-radius: 6px;
    }
    
    .admin-actions {
        display: flex;
        gap: 10px;
    }
    
    .btn-edit {
        background: #10b981;
        color: white;
        border: none;
        padding: 6px 12px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.9rem;
    }
    
    .btn-delete {
        background: #ef4444;
        color: white;
        border: none;
        padding: 6px 12px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.9rem;
    }
    
    .admin-info {
        text-align: center;
        padding: 40px;
        color: #6b7280;
    }
    
    @media (max-width: 768px) {
        .table-header,
        .table-row {
            grid-template-columns: 1fr;
            text-align: center;
        }
        
        .admin-actions {
            justify-content: center;
        }
    }
`;
document.head.appendChild(style);