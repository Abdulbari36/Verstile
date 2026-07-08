const express = require('express');
const {
  loadProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../models/productStore');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(loadProducts());
});

router.get('/:id', (req, res) => {
  const product = loadProducts().find((item) => item.id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

router.post('/', (req, res) => {
  const product = createProduct(req.body);
  res.status(201).json(product);
});

router.patch('/:id', (req, res) => {
  const updated = updateProduct(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const removed = deleteProduct(req.params.id);
  if (!removed) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json({ message: 'Product removed' });
});

module.exports = router;
