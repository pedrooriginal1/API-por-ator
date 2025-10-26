const express = require('express');
const app = express();
app.use(express.json());

// "banco" em memória
let produtos = [
    { id: 1, nome: 'teclado', preco: 100 },
    { id: 2, nome: 'mouse', preco: 50 },
    { id: 3, nome: 'monitor', preco: 50 }
];

// GET /produtos (lista todos)
app.get('/produtos', (req, res) => {
  res.status(200).json(produtos);
});

// GET /produtos/:id (busca por id)
app.get('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find(p => p.id === id);
  if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
  res.status(200).json(produto);
});
