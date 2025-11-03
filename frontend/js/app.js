// Global variables
const API_BASE = '/api';
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Utility functions
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Cart functions
function addToCart(product, quantity = 1) {
    const existingItem = cart.find(item => item.id === product._id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            localStorage.setItem('cart', JSON.stringify(cart));
        }
    }
    updateCartCount();
}

function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// API functions - Using mock data for demo
async function fetchProducts(filters = {}) {
    try {
        // Use mock data instead of API call
        if (typeof mockFetchProducts !== 'undefined') {
            return await mockFetchProducts(filters);
        }
        
        const params = new URLSearchParams();
        Object.keys(filters).forEach(key => {
            if (filters[key]) params.append(key, filters[key]);
        });
        
        const response = await fetch(`${API_BASE}/products?${params}`);
        if (!response.ok) throw new Error('Failed to fetch products');
        return await response.json();
    } catch (error) {
        console.error('Error fetching products:', error);
        showToast('Failed to load products', 'error');
        return [];
    }
}

async function fetchProduct(id) {
    try {
        // Use mock data instead of API call
        if (typeof mockFetchProduct !== 'undefined') {
            return await mockFetchProduct(id);
        }
        
        const response = await fetch(`${API_BASE}/products/${id}`);
        if (!response.ok) throw new Error('Product not found');
        return await response.json();
    } catch (error) {
        console.error('Error fetching product:', error);
        showToast('Product not found', 'error');
        return null;
    }
}

// Product display functions
function createProductCard(product) {
    return `
        <div class="product-card" onclick="viewProduct('${product._id}')">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop'">
                <div class="product-emoji">${product.emoji || '🛍️'}</div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">💰 ${formatPrice(product.price)}</p>
                <p class="product-description">${product.description.substring(0, 80)}...</p>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCartFromCard('${product._id}')">
                    🛒 Add to Cart
                </button>
            </div>
        </div>
    `;
}

// Helper function to add to cart from product card
function addToCartFromCard(productId) {
    const product = sampleProducts.find(p => p._id === productId);
    if (product) {
        addToCart(product);
    }
}

function displayProducts(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = '<div class="empty-state"><h3>No products found</h3><p>Try adjusting your filters</p></div>';
        return;
    }
    
    container.innerHTML = products.map(product => createProductCard(product)).join('');
}

function viewProduct(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

// Category filtering
function filterByCategory(category) {
    window.location.href = `products.html?category=${category}`;
}

// Navigation functions
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    const body = document.body;
    
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    body.classList.toggle('menu-open');
    
    // Close menu when clicking on links
    if (navMenu.classList.contains('active')) {
        const menuLinks = navMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                body.classList.remove('menu-open');
            });
        });
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Load featured products on home page
    if (document.getElementById('featured-products')) {
        loadFeaturedProducts();
    }
});

async function loadFeaturedProducts() {
    try {
        const products = await fetchProducts({ featured: 'true' });
        displayProducts(products, 'featured-products');
    } catch (error) {
        console.error('Error loading featured products:', error);
    }
}

// URL parameter helper
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}