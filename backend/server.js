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

// ============================================
// 📦 ROTAS DE PRODUÇÃO
// ============================================

// Listar toda produção
app.get('/api/producao', async (req, res) => {
  try {
    const producao = await prisma.producao.findMany({
      include: {
        produto: true
      },
      orderBy: {
        data: 'desc'
      }
    });
    res.json(producao);
  } catch (error) {
    console.error('Erro ao buscar produção:', error);
    res.status(500).json({ erro: error.message });
  }
});

// Registrar nova produção
app.post('/api/producao', async (req, res) => {
  try {
    const { produtoId, quantidade, funcionario, observacao } = req.body;
    
    // Validação básica
    if (!produtoId || !quantidade) {
      return res.status(400).json({ erro: 'produtoId e quantidade são obrigatórios' });
    }

    const producao = await prisma.producao.create({
      data: {
        produtoId,
        quantidade: parseInt(quantidade),
        funcionario,
        observacao,
        data: new Date()
      },
      include: {
        produto: true
      }
    });
    
    res.json(producao);
  } catch (error) {
    console.error('Erro ao registrar produção:', error);
    res.status(500).json({ erro: error.message });
  }
});

// Produção de hoje
app.get('/api/producao/hoje', async (req, res) => {
  try {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    
    const amanha = new Date(hoje);
    amanha.setDate(amanha.getDate() + 1);

    const producao = await prisma.producao.findMany({
      where: {
        data: {
          gte: hoje,
          lt: amanha
        }
      },
      include: {
        produto: true
      },
      orderBy: {
        data: 'desc'
      }
    });
    
    res.json(producao);
  } catch (error) {
    console.error('Erro ao buscar produção de hoje:', error);
    res.status(500).json({ erro: error.message });
  }
});

// Detalhe da produção por ID
app.get('/api/producao/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const producao = await prisma.producao.findUnique({
      where: { id },
      include: {
        produto: true
      }
    });
    
    if (!producao) {
      return res.status(404).json({ erro: 'Produção não encontrada' });
    }
    
    res.json(producao);
  } catch (error) {
    console.error('Erro ao buscar produção:', error);
    res.status(500).json({ erro: error.message });
  }
});

// ============================================
// 💰 ROTAS DE VENDAS
// ============================================

// Listar todas vendas
app.get('/api/vendas', async (req, res) => {
  try {
    const vendas = await prisma.venda.findMany({
      include: {
        itens: {
          include: {
            produto: true
          }
        }
      },
      orderBy: {
        data: 'desc'
      }
    });
    res.json(vendas);
  } catch (error) {
    console.error('Erro ao buscar vendas:', error);
    res.status(500).json({ erro: error.message });
  }
});

// Registrar nova venda
app.post('/api/vendas', async (req, res) => {
  try {
    const { valorTotal, formaPagamento, observacao, itens } = req.body;
    
    // Validação básica
    if (!valorTotal || !Array.isArray(itens) || itens.length === 0) {
      return res.status(400).json({ erro: 'valorTotal e itens (array não vazio) são obrigatórios' });
    }

    // Criar venda e itens em transaction
    const venda = await prisma.$transaction(async (tx) => {
      const novaVenda = await tx.venda.create({
        data: {
          valorTotal: parseFloat(valorTotal),
          formaPagamento,
          observacao,
          data: new Date()
        }
      });

      const itensVenda = await Promise.all(
        itens.map(async (item) => {
          return tx.itemVenda.create({
            data: {
              vendaId: novaVenda.id,
              produtoId: item.produtoId,
              quantidade: parseInt(item.quantidade),
              precoUnitario: parseFloat(item.precoUnitario)
            },
            include: {
              produto: true
            }
          });
        })
      );

      return { ...novaVenda, itens: itensVenda };
    });
    
    res.json(venda);
  } catch (error) {
    console.error('Erro ao registrar venda:', error);
    res.status(500).json({ erro: error.message });
  }
});

// Vendas de hoje
app.get('/api/vendas/hoje', async (req, res) => {
  try {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    
    const amanha = new Date(hoje);
    amanha.setDate(amanha.getDate() + 1);

    const vendas = await prisma.venda.findMany({
      where: {
        data: {
          gte: hoje,
          lt: amanha
        }
      },
      include: {
        itens: {
          include: {
            produto: true
          }
        }
      },
      orderBy: {
        data: 'desc'
      }
    });
    
    res.json(vendas);
  } catch (error) {
    console.error('Erro ao buscar vendas de hoje:', error);
    res.status(500).json({ erro: error.message });
  }
});

// Detalhe da venda por ID
app.get('/api/vendas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const venda = await prisma.venda.findUnique({
      where: { id },
      include: {
        itens: {
          include: {
            produto: true
          }
        }
      }
    });
    
    if (!venda) {
      return res.status(404).json({ erro: 'Venda não encontrada' });
    }
    
    res.json(venda);
  } catch (error) {
    console.error('Erro ao buscar venda:', error);
    res.status(500).json({ erro: error.message });
  }
});

// ============================================
// 📦 ROTAS DE ESTOQUE
// ============================================

// Estoque atual de todos produtos (calculado)
app.get('/api/estoque', async (req, res) => {
  try {
    const estoque = await prisma.$queryRaw`
      SELECT 
        p.id as produtoId,
        p.nome,
        p.categoria,
        p.precoVenda,
        p.estoqueMinimo,
        COALESCE(SUM(pr.quantidade), 0) as totalProduzido,
        COALESCE(SUM(iv.quantidade), 0) as totalVendido,
        COALESCE(SUM(pe.quantidade), 0) as totalPerdido,
        (COALESCE(SUM(pr.quantidade), 0) - COALESCE(SUM(iv.quantidade), 0) - COALESCE(SUM(pe.quantidade), 0)) as estoqueAtual
      FROM "Produto" p
      LEFT JOIN "Producao" pr ON p.id = pr."produtoId"
      LEFT JOIN "ItemVenda" iv ON p.id = iv."produtoId"
      LEFT JOIN "Perda" pe ON p.id = pe."produtoId"
      WHERE p.ativo = true
      GROUP BY p.id, p.nome, p.categoria, p.precoVenda, p.estoqueMinimo
      ORDER BY p.nome
    `;
    res.json(estoque);
  } catch (error) {
    console.error('Erro ao calcular estoque:', error);
    res.status(500).json({ erro: error.message });
  }
});

// Produtos com estoque baixo (alertas)
app.get('/api/estoque/alertas', async (req, res) => {
  try {
    const alertas = await prisma.$queryRaw`
      SELECT 
        p.id as produtoId,
        p.nome,
        p.categoria,
        p.precoVenda,
        p.estoqueMinimo,
        (COALESCE(SUM(pr.quantidade), 0) - COALESCE(SUM(iv.quantidade), 0) - COALESCE(SUM(pe.quantidade), 0)) as estoqueAtual
      FROM "Produto" p
      LEFT JOIN "Producao" pr ON p.id = pr."produtoId"
      LEFT JOIN "ItemVenda" iv ON p.id = iv."produtoId"
      LEFT JOIN "Perda" pe ON p.id = pe."produtoId"
      WHERE p.ativo = true
      GROUP BY p.id, p.nome, p.categoria, p.precoVenda, p.estoqueMinimo
      HAVING (COALESCE(SUM(pr.quantidade), 0) - COALESCE(SUM(iv.quantidade), 0) - COALESCE(SUM(pe.quantidade), 0)) < p.estoqueMinimo
      ORDER BY estoqueAtual ASC
    `;
    res.json(alertas);
  } catch (error) {
    console.error('Erro ao buscar alertas de estoque:', error);
    res.status(500).json({ erro: error.message });
  }
});

// ============================================
// 🗑️ ROTAS DE PERDAS
// ============================================

// Listar todas perdas
app.get('/api/perdas', async (req, res) => {
  try {
    const perdas = await prisma.perda.findMany({
      include: {
        produto: true
      },
      orderBy: {
        data: 'desc'
      }
    });
    res.json(perdas);
  } catch (error) {
    console.error('Erro ao buscar perdas:', error);
    res.status(500).json({ erro: error.message });
  }
});

// Registrar nova perda
app.post('/api/perdas', async (req, res) => {
  try {
    const { produtoId, quantidade, motivo } = req.body;
    
    // Validação básica
    if (!produtoId || !quantidade) {
      return res.status(400).json({ erro: 'produtoId e quantidade são obrigatórios' });
    }

    const perda = await prisma.perda.create({
      data: {
        produtoId,
        quantidade: parseInt(quantidade),
        motivo,
        data: new Date()
      },
      include: {
        produto: true
      }
    });
    
    res.json(perda);
  } catch (error) {
    console.error('Erro ao registrar perda:', error);
    res.status(500).json({ erro: error.message });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
  console.log(`📡 Teste: http://localhost:${PORT}/api/health`);
});
