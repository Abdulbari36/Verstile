const state = {
  page: 'home',
  products: [],
  cart: [],
  category: 'All',
  sort: 'featured',
  maxPrice: 200,
  authMode: 'login',
  user: null,
  orders: [],
};

async function initApp() {
  await loadProducts();
  render();
}

async function loadProducts() {
  const res = await fetch('/api/products');
  state.products = await res.json();
}

function render() {
  const app = document.getElementById('app');
  if (state.page === 'home') {
    app.innerHTML = renderHome();
    return;
  }
  if (state.page === 'shop') {
    app.innerHTML = renderShop();
    bindShopEvents();
    return;
  }
  if (state.page === 'product') {
    app.innerHTML = renderProductDetail();
    bindProductEvents();
    return;
  }
  if (state.page === 'cart') {
    app.innerHTML = renderCart();
    bindCartEvents();
    return;
  }
  if (state.page === 'checkout') {
    app.innerHTML = renderCheckout();
    bindCheckoutEvents();
    return;
  }
  if (state.page === 'auth') {
    app.innerHTML = renderAuth();
    return;
  }
  app.innerHTML = renderHome();
}

function showPage(page, id = null) {
  state.page = page;
  if (id) state.selectedProductId = id;
  render();
}

function renderHome() {
  const featured = state.products.slice(0, 4);
  const categories = ['All', ...new Set(state.products.map((p) => p.category))];
  return `
    <section class="container hero">
      <div class="hero-card">
        <div class="eyebrow">New season • curated essentials</div>
        <h1>Elevated style for every part of your day.</h1>
        <p>VERSTILE brings together refined fashion, everyday comfort, and thoughtful design in one modern storefront.</p>
        <div class="hero-actions">
          <button class="btn btn-primary" onclick="showPage('shop')">Shop collection</button>
          <button class="btn btn-secondary" onclick="showPage('cart')">View cart</button>
        </div>
      </div>
      <div class="hero-card hero-visual">
        <img src="/images/jacket.svg" alt="VERSTILE fashion" />
      </div>
    </section>
    <section class="container section">
      <div class="section-head">
        <h2>Featured products</h2>
        <a href="#" onclick="showPage('shop')">Browse all</a>
      </div>
      <div class="cards">
        ${featured.map(cardTemplate).join('')}
      </div>
    </section>
    <section class="container section">
      <div class="section-head">
        <h2>Shop by category</h2>
      </div>
      <div class="cards">
        ${categories.map((cat) => `
          <div class="product-card">
            <h3>${cat}</h3>
            <p>Discover curated pieces in the ${cat.toLowerCase()} edit.</p>
            <button class="btn btn-secondary" onclick="state.category='${cat}'; showPage('shop')">Explore</button>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderShop() {
  const filtered = getFilteredProducts();
  const categories = ['All', ...new Set(state.products.map((p) => p.category))];
  return `
    <section class="container section">
      <div class="section-head">
        <h2>Shop all products</h2>
        <div class="pill">${filtered.length} items</div>
      </div>
      <div class="filters">
        <select id="categoryFilter">
          ${categories.map((cat) => `<option value="${cat}" ${state.category === cat ? 'selected' : ''}>${cat}</option>`).join('')}
        </select>
        <input id="priceFilter" type="range" min="50" max="200" value="${state.maxPrice}" />
        <select id="sortFilter">
          <option value="featured" ${state.sort === 'featured' ? 'selected' : ''}>Featured</option>
          <option value="priceAsc" ${state.sort === 'priceAsc' ? 'selected' : ''}>Price: Low to High</option>
          <option value="priceDesc" ${state.sort === 'priceDesc' ? 'selected' : ''}>Price: High to Low</option>
        </select>
      </div>
      <div class="cards">
        ${filtered.map(cardTemplate).join('')}
      </div>
    </section>
  `;
}

function renderProductDetail() {
  const product = state.products.find((item) => item.id === state.selectedProductId) || state.products[0];
  if (!product) return '<div class="container section">No product loaded.</div>';
  return `
    <section class="container section">
      <div class="grid-2">
        <div class="hero-card hero-visual">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="panel" style="padding:1.2rem;">
          <div class="eyebrow">${product.category}</div>
          <h2>${product.name}</h2>
          <p>${product.description}</p>
          <div class="meta"><span>★ ${product.rating}</span><span class="price">$${product.price}</span></div>
          <div class="stack" style="margin-top:1rem;">
            <div class="field">
              <label>Size</label>
              <select><option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option></select>
            </div>
            <div class="field">
              <label>Color</label>
              <select><option>Ivory</option><option>Graphite</option><option>Ocean</option></select>
            </div>
            <div class="hero-actions">
              <button class="btn btn-primary" onclick="addToCart('${product.id}')">Add to cart</button>
              <button class="btn btn-secondary" onclick="showPage('checkout')">Buy now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCart() {
  const items = state.cart.map((item) => {
    const product = state.products.find((p) => p.id === item.id) || { name: 'Item', price: 0 };
    return `
      <div class="cart-item row">
        <div>
          <strong>${product.name}</strong>
          <div class="pill">$${product.price}</div>
        </div>
        <div class="row">
          <button class="btn btn-secondary" onclick="updateQty('${item.id}', -1)">−</button>
          <strong>${item.qty}</strong>
          <button class="btn btn-secondary" onclick="updateQty('${item.id}', 1)">+</button>
          <button class="btn btn-primary" onclick="removeFromCart('${item.id}')">Remove</button>
        </div>
      </div>
    `;
  }).join('');
  const subtotal = state.cart.reduce((sum, item) => sum + (getProductPrice(item.id) * item.qty), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  return `
    <section class="container section cart">
      <div>
        <h2>Your cart</h2>
        <div class="cart-list">${items || '<div class="cart-item">Your cart is empty.</div>'}</div>
      </div>
      <div class="summary stack">
        <h3>Order summary</h3>
        <div class="row"><span>Subtotal</span><strong>$${subtotal.toFixed(2)}</strong></div>
        <div class="row"><span>Tax</span><strong>$${tax.toFixed(2)}</strong></div>
        <div class="row"><span>Total</span><strong>$${total.toFixed(2)}</strong></div>
        <button class="btn btn-primary" onclick="showPage('checkout')">Proceed to checkout</button>
      </div>
    </section>
  `;
}

function renderCheckout() {
  const subtotal = state.cart.reduce((sum, item) => sum + (getProductPrice(item.id) * item.qty), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  return `
    <section class="container section cart">
      <div class="form-panel stack">
        <h2>Checkout</h2>
        <div class="grid-2">
          <div class="field"><label>Name</label><input id="name" placeholder="Jordan Lee" /></div>
          <div class="field"><label>Email</label><input id="email" placeholder="you@example.com" /></div>
        </div>
        <div class="field"><label>Address</label><textarea id="address" placeholder="123 Market Street"></textarea></div>
        <div class="field"><label>Payment</label><select id="payment"><option>Card</option><option>PayPal</option><option>Cash on Delivery</option></select></div>
        <button class="btn btn-primary" onclick="placeOrder()">Place order</button>
      </div>
      <div class="summary stack">
        <h3>Summary</h3>
        ${state.cart.map((item) => {
          const product = state.products.find((p) => p.id === item.id);
          return `<div class="row"><span>${product?.name} × ${item.qty}</span><strong>$${(product?.price || 0) * item.qty}</strong></div>`;
        }).join('')}
        <div class="row"><span>Subtotal</span><strong>$${subtotal.toFixed(2)}</strong></div>
        <div class="row"><span>Tax</span><strong>$${tax.toFixed(2)}</strong></div>
        <div class="row"><span>Total</span><strong>$${total.toFixed(2)}</strong></div>
      </div>
    </section>
  `;
}

function renderAuth() {
  return `
    <section class="container section">
      <div class="grid-2">
        <div class="form-panel stack">
          <h2>${state.authMode === 'login' ? 'Welcome back' : 'Create account'}</h2>
          <div class="field"><label>Email</label><input id="authEmail" placeholder="you@example.com" /></div>
          <div class="field"><label>Password</label><input id="authPassword" type="password" placeholder="••••••••" /></div>
          <button class="btn btn-primary" onclick="handleAuth()">${state.authMode === 'login' ? 'Log in' : 'Sign up'}</button>
          <a href="#" onclick="toggleAuthMode()">${state.authMode === 'login' ? 'Need an account? Sign up' : 'Already have an account? Log in'}</a>
        </div>
        <div class="summary stack">
          <h3>Member perks</h3>
          <p>Track orders, save favorites, and unlock early access to launches.</p>
          <div class="pill">Fast checkout</div>
          <div class="pill">Exclusive drops</div>
        </div>
      </div>
    </section>
  `;
}

function cardTemplate(product) {
  return `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="meta">
        <span>★ ${product.rating}</span>
        <span class="price">$${product.price}</span>
      </div>
      <div class="hero-actions" style="margin-top:.8rem;">
        <button class="btn btn-primary" onclick="addToCart('${product.id}')">Add to cart</button>
        <button class="btn btn-secondary" onclick="showPage('product', '${product.id}')">Details</button>
      </div>
    </div>
  `;
}

function bindShopEvents() {
  const categoryFilter = document.getElementById('categoryFilter');
  const priceFilter = document.getElementById('priceFilter');
  const sortFilter = document.getElementById('sortFilter');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      state.category = e.target.value;
      render();
    });
  }
  if (priceFilter) {
    priceFilter.addEventListener('input', (e) => {
      state.maxPrice = Number(e.target.value);
      render();
    });
  }
  if (sortFilter) {
    sortFilter.addEventListener('change', (e) => {
      state.sort = e.target.value;
      render();
    });
  }
}

function bindProductEvents() {}
function bindCartEvents() {}
function bindCheckoutEvents() {}

function getFilteredProducts() {
  let products = state.products.filter((p) => state.category === 'All' || p.category === state.category);
  products = products.filter((p) => p.price <= state.maxPrice);
  if (state.sort === 'priceAsc') products.sort((a, b) => a.price - b.price);
  if (state.sort === 'priceDesc') products.sort((a, b) => b.price - a.price);
  return products;
}

function getProductPrice(id) {
  return state.products.find((p) => p.id === id)?.price || 0;
}

function addToCart(productId) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: productId, qty: 1 });
  render();
}

function updateQty(productId, delta) {
  state.cart = state.cart
    .map((item) => item.id === productId ? { ...item, qty: item.qty + delta } : item)
    .filter((item) => item.qty > 0);
  render();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  render();
}

function toggleAuthMode() {
  state.authMode = state.authMode === 'login' ? 'signup' : 'login';
  render();
}

function handleAuth() {
  const email = document.getElementById('authEmail')?.value || 'guest@verstile.com';
  const password = document.getElementById('authPassword')?.value || 'demo';
  state.user = { email, password };
  render();
}

async function placeOrder() {
  const name = document.getElementById('name')?.value || 'Guest';
  const email = document.getElementById('email')?.value || 'guest@verstile.com';
  const address = document.getElementById('address')?.value || 'N/A';
  const payment = document.getElementById('payment')?.value || 'Card';
  const payload = { name, email, address, payment, items: state.cart };
  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const order = await res.json();
  state.orders.push(order);
  state.cart = [];
  alert(`Order placed successfully! Reference: ${order.id}`);
  showPage('home');
}

window.showPage = showPage;
window.addToCart = addToCart;
window.updateQty = updateQty;
window.removeFromCart = removeFromCart;
window.toggleAuthMode = toggleAuthMode;
window.handleAuth = handleAuth;
window.placeOrder = placeOrder;

initApp();
