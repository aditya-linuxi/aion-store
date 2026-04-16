// Global State Management
let cart = JSON.parse(localStorage.getItem('aion_cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('aion_user')) || null;

// Ensure products loaded
const products = window.storeProducts || [];

function saveCart() {
    localStorage.setItem('aion_cart', JSON.stringify(cart));
    updateCartIcon();
}

function updateCartIcon() {
    const cartCountEl = document.getElementById('cart-count');
    if(cartCountEl) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.textContent = totalItems;
    }
}

// Global Nav Update
function renderNavState() {
    const userContainer = document.getElementById('nav-user-area');
    if(!userContainer) return;

    if(currentUser) {
        userContainer.innerHTML = `<span style="margin-right: 15px; color: var(--primary);">Hello, ${currentUser.username}</span> <a href="#" id="logout-btn" class="nav-link">Logout</a>`;
        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('aion_user');
            window.location.reload();
        });
    } else {
        userContainer.innerHTML = `<a href="login.html" class="nav-link">Sign In</a> <a href="register.html" class="nav-link">Register</a>`;
    }
}

// Core App Functions
window.addToCart = function(productId) {
    const existing = cart.find(i => i.id === productId);
    if(existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    saveCart();
    // Pulse animation
    const cartIconEl = document.getElementById('cart-btn');
    if(cartIconEl) {
        cartIconEl.classList.remove('animate-cart');
        void cartIconEl.offsetWidth;
        cartIconEl.classList.add('animate-cart');
    }
};

window.buyNow = function(productId) {
    addToCart(productId);
    window.location.href = 'checkout.html';
};

// ======================================
// Page Specific Logic: index.html
// ======================================
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
let currentPage = 1;
const itemsPerPage = 20;
let filteredProducts = [...products];

if(productGrid) {
    function renderProducts() {
        productGrid.innerHTML = '';
        const start = (currentPage - 1) * itemsPerPage;
        const pageItems = filteredProducts.slice(0, start + itemsPerPage); // Infinite scroll mock

        if (pageItems.length === 0) {
            productGrid.innerHTML = '<p style="color:var(--text-muted); grid-column: 1/-1; text-align:center;">No gear found.</p>';
            return;
        }

        pageItems.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="card-image-wrap">
                    <span class="card-category">${product.category}</span>
                    <img src="${product.image}" loading="lazy" alt="${product.name}" class="card-image">
                </div>
                <div class="card-info">
                    <h3 title="${product.name}">${product.name}</h3>
                    <div class="card-price-row">
                        <span class="price">$${product.price.toFixed(2)}</span>
                    </div>
                </div>
                <div style="display:flex; gap:10px; margin-top:10px;">
                    <button class="add-btn cart-btn-ui" onclick="addToCart('${product.id}')">Add to Cart</button>
                    <button class="add-btn buy-btn-ui" onclick="buyNow('${product.id}')">Buy Now</button>
                </div>
            `;
            productGrid.appendChild(card);
        });

        // Add load more button
        if(start + itemsPerPage < filteredProducts.length) {
            const loadMoreWrap = document.createElement('div');
            loadMoreWrap.style.gridColumn = '1/-1';
            loadMoreWrap.style.textAlign = 'center';
            loadMoreWrap.style.marginTop = '2rem';
            loadMoreWrap.innerHTML = `<button id="load-more" class="primary-btn">Load More Tech</button>`;
            productGrid.appendChild(loadMoreWrap);
            document.getElementById('load-more').addEventListener('click', () => {
                currentPage++;
                renderProducts();
            });
        }
    }

    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm) || p.category.toLowerCase().includes(searchTerm));
            currentPage = 1;
            renderProducts();
        });
    }

    renderProducts();
}

// Init Global
updateCartIcon();
renderNavState();
