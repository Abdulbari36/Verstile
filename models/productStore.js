const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, '..', 'data', 'products.json');
let productsCache = null;

function loadProducts() {
  if (productsCache) {
    return productsCache;
  }

  const raw = fs.readFileSync(productsPath, 'utf8');
  productsCache = JSON.parse(raw);
  return productsCache;
}

function saveProducts(products) {
  fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));
  productsCache = products;
}

function createProduct(product) {
  const products = loadProducts();
  const nextProduct = {
    id: `p${Date.now()}`,
    ...product,
  };
  products.push(nextProduct);
  saveProducts(products);
  return nextProduct;
}

function updateProduct(id, updates) {
  const products = loadProducts();
  const index = products.findIndex((item) => item.id === id);
  if (index === -1) {
    return null;
  }

  products[index] = { ...products[index], ...updates };
  saveProducts(products);
  return products[index];
}

function deleteProduct(id) {
  const products = loadProducts();
  const filtered = products.filter((item) => item.id !== id);
  if (filtered.length === products.length) {
    return false;
  }

  saveProducts(filtered);
  return true;
}

module.exports = {
  loadProducts,
  saveProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};
