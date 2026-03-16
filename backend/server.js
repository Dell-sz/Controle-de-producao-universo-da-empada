const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();

const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await prisma.$connect();
    res.json({ status: 'OK', message: '🚀 Backend rodando na porta ' + PORT });
  } catch (error) {
    res.status(500).json({ error: 'Erro na conexão com banco' });
  }
});

// TODO: Add routes for /api/produtos, /api/producao, /api/vendas etc.
// Import from routes/ once implemented

app.listen(PORT, () => {
  console.log(`🚀 Backend rodando na porta ${PORT}`);
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
