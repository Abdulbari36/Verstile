const express = require('express');
const path = require('path');
const productsRouter = require('../routes/products');
const ordersRouter = require('../routes/orders');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.listen(port, () => {
  console.log(`VERSTILE store running at http://localhost:${port}`);
});
