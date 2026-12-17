const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());             // allow React (port 3000) to call this API
app.use(express.json());     // parse JSON request bodies

let products = [
  { id: 1, name: 'Laptop', price: 55000 },
  { id: 2, name: 'Mouse',   price: 600   },
  { id: 3, name: 'Monitor', price: 12500 }
];
let nextId = 4;

// READ all
app.get('/api/products', (req, res) => res.json(products));

// READ one
app.get('/api/products/:id', (req, res) => {
  const p = products.find(x => x.id === +req.params.id);
  p ? res.json(p) : res.status(404).json({ error: 'Not found' });
});

// CREATE
app.post('/api/products', (req, res) => {
  const { name, price } = req.body;
  if (!name || !price)
    return res.status(400).json({ error: 'name & price required' });
  const p = { id: nextId++, name, price };
  products.push(p);
  res.status(201).json(p);
});

// UPDATE
app.put('/api/products/:id', (req, res) => {
  const p = products.find(x => x.id === +req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  Object.assign(p, req.body);
  res.json(p);
});

// DELETE
app.delete('/api/products/:id', (req, res) => {
  products = products.filter(x => x.id !== +req.params.id);
  res.json({ message: 'Deleted' });
});

app.listen(5001, () =>
  console.log('Express server running on http://localhost:5001'));
