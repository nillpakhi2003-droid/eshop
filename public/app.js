// Initialize data and load page
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let currentFilter = '';

// Color palette for shop badges
const colorPalette = [
    'from-blue-400 to-blue-600',
    'from-pink-400 to-pink-600',
    'from-green-400 to-green-600',
    'from-purple-400 to-purple-600',
    'from-orange-400 to-orange-600',
    'from-red-400 to-red-600',
    'from-indigo-400 to-indigo-600',
    'from-cyan-400 to-cyan-600',
    'from-yellow-400 to-yellow-600',
    'from-teal-400 to-teal-600',
    'from-rose-400 to-rose-600',
    'from-lime-400 to-lime-600'
];

function getShopColor(index) {
    return colorPalette[index % colorPalette.length];
}

function getInitials(name) {
    return name.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase();
}

function loadShops() {
    const shops = JSON.parse(localStorage.getItem('shops') || '[]');
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const container = document.getElementById('shopsContainer');
    
    // Update counters
    document.getElementById('shopCount').textContent = shops.length;
    document.getElementById('shopSubtitle').textContent = `${shops.length}+ দোকান থেকে কিনুন`;
    
    if (shops.length === 0) {
        container.innerHTML = '<p class="col-span-full text-center text-gray-500 py-8">কোন দোকান নেই। Admin থেকে দোকান যোগ করুন।</p>';
        return;
    }

    container.innerHTML = shops.map((shop, index) => {
        const shopProducts = products.filter(p => p.shopId === shop.id && p.status === 'active');
        const productCount = shopProducts.length;
        
        return `
            <div class="bg-white rounded-lg shadow hover:shadow-xl transition p-4 text-center cursor-pointer border-2 border-transparent hover:border-orange-500">
                <div class="w-20 h-20 mx-auto bg-gradient-to-br ${getShopColor(index)} rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3">
                    ${getInitials(shop.shopName)}
                </div>
                <h3 class="font-semibold text-sm mb-1">${shop.shopName}</h3>
                <p class="text-xs text-gray-500 mb-2">${productCount}টি পণ্য</p>
                <div class="flex items-center justify-center mb-2 text-xs">
                    <span class="text-yellow-400">★★★★☆</span>
                    <span class="text-gray-500 ml-1">(4.7)</span>
                </div>
                <a href="shop.html?id=${shop.id}" class="block w-full bg-orange-500 text-white text-xs py-1.5 rounded hover:bg-orange-600">
                    দোকান দেখুন
                </a>
            </div>
        `;
    }).join('');
}

function loadProducts(featured = false) {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const activeProducts = products.filter(p => p.status === 'active');
    
    // Update total products counter
    document.getElementById('totalProducts').textContent = activeProducts.length;
    
    // Filter products
    let displayProducts = activeProducts;
    if (currentFilter) {
        displayProducts = activeProducts.filter(p => p.category === currentFilter);
    }
    
    // Sort by discount for featured
    if (featured) {
        displayProducts = displayProducts.filter(p => p.discount > 0)
            .sort((a, b) => b.discount - a.discount)
            .slice(0, 12);
    }
    
    const containerId = featured ? 'featuredProducts' : 'productsContainer';
    const container = document.getElementById(containerId);
    
    if (displayProducts.length === 0) {
        container.innerHTML = '<p class="col-span-full text-center text-gray-500 py-8">কোন পণ্য নেই। Shop Owner লগইন করে পণ্য যোগ করুন।</p>';
        return;
    }

    container.innerHTML = displayProducts.map(product => {
        const discountedPrice = product.price - (product.price * product.discount / 100);
        const shops = JSON.parse(localStorage.getItem('shops') || '[]');
        const shop = shops.find(s => s.id === product.shopId);
        const shopIndex = shops.findIndex(s => s.id === product.shopId);
        
        return `
            <div class="product-card bg-white rounded-lg shadow hover:shadow-lg transition p-4">
                <div class="relative">
                    <img src="${product.image}" alt="${product.name}" 
                        class="w-full h-40 object-cover rounded-lg mb-3" 
                        onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}'">
                    ${product.discount > 0 ? `<div class="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">-${product.discount}%</div>` : ''}
                </div>
                <div class="flex items-center gap-2 mb-2">
                    <div class="w-6 h-6 bg-gradient-to-br ${getShopColor(shopIndex)} rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ${getInitials(product.shopName)}
                    </div>
                    <span class="text-xs text-gray-500">${product.shopName}</span>
                </div>
                <h3 class="text-sm text-gray-800 mb-2 line-clamp-2 h-10">${product.name}</h3>
                <div class="flex items-center justify-between mb-2">
                    <div>
                        ${product.discount > 0 ? `
                            <p class="text-orange-500 font-bold">৳${Math.round(discountedPrice)}</p>
                            <p class="text-gray-400 text-xs line-through">৳${product.price}</p>
                        ` : `
                            <p class="text-orange-500 font-bold">৳${product.price}</p>
                        `}
                    </div>
                    <div class="text-yellow-400 text-xs">★★★★☆</div>
                </div>
                <div class="text-xs text-gray-500 mb-3">Stock: ${product.stock}</div>
                <button onclick="addToCart('${product.id}')" 
                    class="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 text-sm font-semibold ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}"
                    ${product.stock === 0 ? 'disabled' : ''}>
                    ${product.stock === 0 ? 'স্টক নেই' : 'কার্টে যোগ করুন'}
                </button>
            </div>
        `;
    }).join('');
}

function addToCart(productId) {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const product = products.find(p => p.id === productId);
    
    if (!product || product.stock === 0) {
        alert('দুঃখিত, এই পণ্যটি স্টকে নেই।');
        return;
    }
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            alert('স্টকের চেয়ে বেশি পরিমাণ যোগ করা যাবে না।');
            return;
        }
    } else {
        cart.push({
            productId: productId,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showCartNotification(product.name);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.productId !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartQuantity(productId, change) {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.productId === productId);
    
    if (cartItem) {
        const newQuantity = cartItem.quantity + change;
        
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else if (newQuantity <= product.stock) {
            cartItem.quantity = newQuantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
        } else {
            alert('স্টকের চেয়ে বেশি পরিমাণ যোগ করা যাবে না।');
        }
    }
}

function updateCartUI() {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartCountMobile = document.getElementById('cartCountMobile');
    const cartTotal = document.getElementById('cartTotal');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    if (cartCountMobile) cartCountMobile.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center text-gray-500 py-8">কার্ট খালি</p>';
        cartTotal.textContent = '৳0';
        return;
    }
    
    let total = 0;
    
    cartItemsContainer.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return '';
        
        const price = product.price - (product.price * product.discount / 100);
        const itemTotal = price * item.quantity;
        total += itemTotal;
        
        return `
            <div class="flex gap-3 mb-4 pb-4 border-b">
                <img src="${product.image}" alt="${product.name}" class="w-20 h-20 object-cover rounded" 
                    onerror="this.src='https://via.placeholder.com/80x80?text=Product'">
                <div class="flex-1">
                    <h3 class="text-sm font-semibold mb-1">${product.name}</h3>
                    <p class="text-xs text-gray-500 mb-2">${product.shopName}</p>
                    <p class="text-orange-500 font-bold mb-2">৳${Math.round(price)}</p>
                    <div class="flex items-center gap-2">
                        <button onclick="updateCartQuantity('${product.id}', -1)" 
                            class="w-6 h-6 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300">-</button>
                        <span class="text-sm font-semibold">${item.quantity}</span>
                        <button onclick="updateCartQuantity('${product.id}', 1)" 
                            class="w-6 h-6 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300">+</button>
                        <button onclick="removeFromCart('${product.id}')" 
                            class="ml-auto text-red-500 hover:text-red-700 text-sm">🗑️</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    cartTotal.textContent = `৳${Math.round(total)}`;
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('hidden');
}

function showCartNotification(productName) {
    // Simple notification - you can enhance this
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    notification.textContent = `${productName} কার্টে যোগ হয়েছে!`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const activeProducts = products.filter(p => p.status === 'active');
    
    const filtered = activeProducts.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm) ||
        p.shopName.toLowerCase().includes(searchTerm)
    );
    
    const container = document.getElementById('productsContainer');
    
    if (filtered.length === 0) {
        container.innerHTML = '<p class="col-span-full text-center text-gray-500 py-8">কোন পণ্য পাওয়া যায়নি।</p>';
        return;
    }

    container.innerHTML = filtered.map(product => {
        const discountedPrice = product.price - (product.price * product.discount / 100);
        const shops = JSON.parse(localStorage.getItem('shops') || '[]');
        const shopIndex = shops.findIndex(s => s.id === product.shopId);
        
        return `
            <div class="product-card bg-white rounded-lg shadow hover:shadow-lg transition p-4">
                <div class="relative">
                    <img src="${product.image}" alt="${product.name}" 
                        class="w-full h-40 object-cover rounded-lg mb-3" 
                        onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}'">
                    ${product.discount > 0 ? `<div class="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">-${product.discount}%</div>` : ''}
                </div>
                <div class="flex items-center gap-2 mb-2">
                    <div class="w-6 h-6 bg-gradient-to-br ${getShopColor(shopIndex)} rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ${getInitials(product.shopName)}
                    </div>
                    <span class="text-xs text-gray-500">${product.shopName}</span>
                </div>
                <h3 class="text-sm text-gray-800 mb-2 line-clamp-2 h-10">${product.name}</h3>
                <div class="flex items-center justify-between mb-2">
                    <div>
                        ${product.discount > 0 ? `
                            <p class="text-orange-500 font-bold">৳${Math.round(discountedPrice)}</p>
                            <p class="text-gray-400 text-xs line-through">৳${product.price}</p>
                        ` : `
                            <p class="text-orange-500 font-bold">৳${product.price}</p>
                        `}
                    </div>
                    <div class="text-yellow-400 text-xs">★★★★☆</div>
                </div>
                <button onclick="addToCart('${product.id}')" 
                    class="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 text-sm font-semibold">
                    কার্টে যোগ করুন
                </button>
            </div>
        `;
    }).join('');
}

function filterByCategory(category) {
    currentFilter = category;
    loadProducts();
}

// Add enter key support for search
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
});

// Load everything on page load
loadShops();
loadProducts();
loadProducts(true); // Load featured products
updateCartUI();
