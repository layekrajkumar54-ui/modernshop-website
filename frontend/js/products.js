// Products page functionality
let currentFilters = {};

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    // Get initial filters from URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');
    
    if (category) {
        document.getElementById('category-filter').value = category;
        currentFilters.category = category;
    }
    
    if (search) {
        document.getElementById('search-input').value = search;
        currentFilters.search = search;
    }
    
    // Load products
    loadProducts();
});

// Load products with current filters
async function loadProducts() {
    try {
        const products = await fetchProducts(currentFilters);
        displayProductsByCategory(products);
    } catch (error) {
        console.error('Error loading products:', error);
        document.querySelector('.product-sections').innerHTML = 
            '<div class="empty-state"><h3>Error loading products</h3><p>Please try again later</p></div>';
    }
}

// Display products organized by category
function displayProductsByCategory(products) {
    const categoryGrids = {
        'Electronics': 'electronics-grid',
        'Clothing': 'clothing-grid',
        'Accessories': 'accessories-grid',
        'Books': 'books-grid',
        'Home & Kitchen': 'home-grid',
        'Beauty': 'beauty-grid',
        'Sports & Fitness': 'sports-grid',
        'Arts & Crafts': 'arts-grid',
        'Automotive': 'automotive-grid',
        'Toys & Games': 'toys-grid',
        'Jewelry': 'jewelry-grid',
        'Home & Garden': 'home-grid',
        'Home & Bedroom': 'home-grid'
    };

    // Clear all grids
    Object.values(categoryGrids).forEach(gridId => {
        const grid = document.getElementById(gridId);
        if (grid) grid.innerHTML = '';
    });

    // Group products by category
    const productsByCategory = {};
    products.forEach(product => {
        const category = product.category;
        if (!productsByCategory[category]) {
            productsByCategory[category] = [];
        }
        productsByCategory[category].push(product);
    });

    // Display products in their respective sections
    Object.keys(productsByCategory).forEach(category => {
        const gridId = categoryGrids[category];
        const grid = document.getElementById(gridId);
        
        if (grid) {
            const categoryProducts = productsByCategory[category];
            displayProducts(categoryProducts, gridId);
            
            // Show/hide section based on products
            const section = grid.closest('.category-section');
            if (section) {
                section.style.display = categoryProducts.length > 0 ? 'block' : 'none';
            }
        }
    });
}

// Search products
function searchProducts() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        currentFilters.search = searchTerm;
    } else {
        delete currentFilters.search;
    }
    
    loadProducts();
    updateURL();
}

// Filter products
function filterProducts() {
    const categoryFilter = document.getElementById('category-filter');
    const minPriceInput = document.getElementById('min-price');
    const maxPriceInput = document.getElementById('max-price');
    
    // Update filters
    if (categoryFilter.value) {
        currentFilters.category = categoryFilter.value;
    } else {
        delete currentFilters.category;
    }
    
    if (minPriceInput.value) {
        currentFilters.minPrice = minPriceInput.value;
    } else {
        delete currentFilters.minPrice;
    }
    
    if (maxPriceInput.value) {
        currentFilters.maxPrice = maxPriceInput.value;
    } else {
        delete currentFilters.maxPrice;
    }
    
    loadProducts();
    updateURL();
}

// Update URL with current filters
function updateURL() {
    const params = new URLSearchParams();
    
    Object.keys(currentFilters).forEach(key => {
        if (currentFilters[key]) {
            params.append(key, currentFilters[key]);
        }
    });
    
    const newURL = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newURL);
}

// Add event listeners for Enter key on search
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
});