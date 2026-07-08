const express = require('express');

const router = express.Router();
let orders = [];

router.get('/', (req, res) => {
  res.json(orders);
});

router.post('/', (req, res) => {
  const order = {
    id: `ord-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  res.status(201).json(order);
});

module.exports = router;
