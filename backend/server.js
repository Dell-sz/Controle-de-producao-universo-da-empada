const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));
app.use(express.json());

// Rota de teste
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date(),
    message: 'Backend funcionando!'
  });
});

// ROTAS DE PRODUTOS
app.get('/api/produtos', async (req, res) => {
  try {
    const produtos = await prisma.produto.findMany({
      where: { ativo: true }
    });
    res.json(produtos);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

app.post('/api/produtos', async (req, res) => {
  try {
    const { nome, categoria, precoVenda, estoqueMinimo } = req.body;
    const produto = await prisma.produto.create({
      data: {
        nome,
        categoria,
        precoVenda: parseFloat(precoVenda),
        estoqueMinimo: parseInt(estoqueMinimo) || 10
      }
    });
    res.json(produto);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
  console.log(`📡 Teste: http://localhost:${PORT}/api/health`);
});
