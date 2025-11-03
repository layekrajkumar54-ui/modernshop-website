// Product detail page functionality

// Load product details
async function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        showProductNotFound();
        return;
    }
    
    try {
        const product = await fetchProduct(productId);
        
        if (!product) {
            showProductNotFound();
            return;
        }
        
        displayProductDetail(product);
        updateBreadcrumb(product.name);
        loadProductReviews(productId);
        
    } catch (error) {
        console.error('Error loading product:', error);
        showProductNotFound();
    }
}

// Display product details with modern UI
function displayProductDetail(product) {
    const container = document.getElementById('product-detail');
    
    // Generate multiple product images (simulate gallery)
    const imageGallery = generateImageGallery(product.image);
    
    container.innerHTML = `
        <div class="product-gallery">
            <div class="main-image-container">
                <img src="${product.image}" alt="${product.name}" class="main-product-image" id="main-image">
                <div class="image-zoom-overlay"></div>
            </div>
            <div class="thumbnail-gallery">
                ${imageGallery}
            </div>
        </div>
        
        <div class="product-info-panel">
            <div class="product-header">
                <div class="product-emoji-large">${product.emoji || '🛍️'}</div>
                <div class="product-title-section">
                    <h1 class="product-title">${product.name}</h1>
                    <div class="product-category">${product.category}</div>
                </div>
            </div>
            
            <div class="price-section">
                <div class="current-price">$${product.price.toFixed(2)}</div>
                <div class="price-badge">Best Price</div>
            </div>
            
            <div class="product-description">
                <h3>Product Description</h3>
                <p>${product.description}</p>
            </div>
            
            <div class="product-features">
                <h3>Key Features</h3>
                <ul>
                    <li>✓ Premium Quality Materials</li>
                    <li>✓ Fast & Free Shipping</li>
                    <li>✓ 30-Day Money Back Guarantee</li>
                    <li>✓ 24/7 Customer Support</li>
                </ul>
            </div>
            
            <div class="purchase-section">
                <div class="quantity-selector">
                    <label>Quantity:</label>
                    <div class="quantity-controls">
                        <button onclick="changeQuantity(-1)" class="qty-btn">-</button>
                        <input type="number" id="quantity" value="1" min="1" max="10">
                        <button onclick="changeQuantity(1)" class="qty-btn">+</button>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <button onclick="addToCartFromDetail()" class="add-to-cart-detail">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                            <path d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7Z"/>
                        </svg>
                        Add to Cart
                    </button>
                    <button onclick="buyNow()" class="buy-now-btn">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                            <path d="M13 17.5C13 19.43 11.43 21 9.5 21S6 19.43 6 17.5 7.57 14 9.5 14 13 15.57 13 17.5ZM22 17.5C22 19.43 20.43 21 18.5 21S15 19.43 15 17.5 16.57 14 18.5 14 22 15.57 22 17.5Z"/>
                        </svg>
                        Buy Now
                    </button>
                </div>
            </div>
            
            <div class="trust-badges">
                <div class="badge">🔒 Secure Payment</div>
                <div class="badge">🚚 Free Shipping</div>
                <div class="badge">↩️ Easy Returns</div>
            </div>
        </div>
    `;
}

// Generate image gallery with multiple views
function generateImageGallery(mainImage) {
    const variations = [
        mainImage,
        mainImage.replace('?w=400&h=400', '?w=400&h=400&sat=-100'), // B&W version
        mainImage.replace('?w=400&h=400', '?w=400&h=400&sepia=80'), // Sepia version
        mainImage.replace('?w=400&h=400', '?w=400&h=400&hue=180') // Hue shifted
    ];
    
    return variations.map((img, index) => 
        `<img src="${img}" alt="Product view ${index + 1}" class="thumbnail-image" onclick="changeMainImage('${img}')">`
    ).join('');
}

// Change main product image
function changeMainImage(imageSrc) {
    document.getElementById('main-image').src = imageSrc;
}

// Quantity controls
function changeQuantity(change) {
    const quantityInput = document.getElementById('quantity');
    let currentValue = parseInt(quantityInput.value);
    let newValue = currentValue + change;
    
    if (newValue >= 1 && newValue <= 10) {
        quantityInput.value = newValue;
    }
}

// Add to cart from detail page
function addToCartFromDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const quantity = parseInt(document.getElementById('quantity').value);
    
    const product = sampleProducts.find(p => p._id === productId);
    if (product) {
        addToCart(product, quantity);
    }
}

// Buy now functionality
function buyNow() {
    addToCartFromDetail();
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 500);
}

// Show product not found
function showProductNotFound() {
    const container = document.getElementById('product-detail');
    container.innerHTML = `
        <div class="product-not-found">
            <div class="not-found-icon">🔍</div>
            <h2>Product Not Found</h2>
            <p>Sorry, the product you're looking for doesn't exist or has been removed.</p>
            <a href="products.html" class="back-to-products">Browse All Products</a>
        </div>
    `;
}

// Update breadcrumb
function updateBreadcrumb(productName) {
    const breadcrumb = document.getElementById('product-breadcrumb');
    if (breadcrumb) {
        breadcrumb.textContent = productName;
    }
}

// Load product reviews (mock data)
function loadProductReviews(productId) {
    const reviewsList = document.getElementById('reviews-list');
    const mockReviews = [
        {
            user: 'Sarah Johnson',
            rating: 5,
            comment: 'Excellent product! Exactly as described and fast shipping.',
            date: '2024-01-10'
        },
        {
            user: 'Mike Chen',
            rating: 4,
            comment: 'Good quality, would recommend to others.',
            date: '2024-01-08'
        },
        {
            user: 'Emma Wilson',
            rating: 5,
            comment: 'Love it! Great value for money.',
            date: '2024-01-05'
        }
    ];
    
    reviewsList.innerHTML = mockReviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div class="review-user">${review.user}</div>
                <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}</div>
            </div>
            <div class="review-comment">${review.comment}</div>
            <div class="review-date">${new Date(review.date).toLocaleDateString()}</div>
        </div>
    `).join('');
}

// Initialize product detail page
document.addEventListener('DOMContentLoaded', function() {
    loadProductDetail();
});