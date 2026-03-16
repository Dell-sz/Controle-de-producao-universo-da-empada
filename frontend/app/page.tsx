'use client';

import { useEffect, useState } from 'react';
import { 
  CurrencyDollarIcon, 
  CubeIcon, 
  ShoppingCartIcon, 
  ExclamationCircleIcon,
  TrendingUpIcon
} from '@heroicons/react/outline';
import StatsCard from './components/StatsCard';
import ProducaoChart from './components/ProducaoChart';
import TabelaProdutos from './components/TabelaProdutos';
import { produtosAPI } from '../lib/api';

interface Produto {
  id: string;
  nome: string;
  categoria: string;
  precoVenda: number;
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    produtos: [] as Produto[],
    producaoHoje: 1250,
    vendasHoje: 980,
    valorVendasHoje: 2450.50,
    alertas: [
      { produto: 'Coxinha', estoque: 8, minimo: 10 },
      { produto: 'Quibe', estoque: 5, minimo: 10 },
    ]
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const carregarDashboard = async () => {
      try {
        const response = await produtosAPI.listar();
        const produtos = response.data as Produto[];
        
        // Calculate dynamic stats from API data
        const totalValorPotencial = produtos.reduce((acc, p) => acc + p.precoVenda, 0);
        const numCategorias = new Set(produtos.map(p => p.categoria)).size;

        setData(prev => ({
          ...prev,
          produtos,
          valorVendasHoje: totalValorPotencial * 0.5, // Simulated
        }));
        setError(null);
      } catch (err: any) {
        console.error('Erro ao carregar dashboard:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    carregarDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-800 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <ExclamationCircleIcon className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-red-800 mb-2">Erro de conexão</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <p className="text-gray-600 mb-6">Verifique se o backend está rodando em http://localhost:3001</p>
          <button 
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-xl font-medium hover-scale transition-all"
            onClick={() => window.location.reload()}
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-1">Bem-vindo ao sistema de controle de produção</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Produção Hoje"
          value={`${data.producaoHoje} un`}
          icon={<CubeIcon className="h-8 w-8" />}
          color="blue"
          trend={12}
        />
        
        <StatsCard
          title="Vendas Hoje"
          value={`${data.vendasHoje} un`}
          icon={<ShoppingCartIcon className="h-8 w-8" />}
          color="green"
          trend={8}
        />
        
        <StatsCard
          title="Faturamento Hoje"
          value={`R$ ${data.valorVendasHoje.toFixed(2)}`}
          icon={<CurrencyDollarIcon className="h-8 w-8" />}
          color="yellow"
          trend={5}
        />
        
        <StatsCard
          title="Total Produtos"
          value={data.produtos.length}
          icon={<TrendingUpIcon className="h-8 w-8" />}
          color="purple"
        />
      </div>

      {/* Alertas */}
      {data.alertas.length > 0 && (
        <div className="mb-8 bg-red-50 border-l-4 border-red-500 rounded-lg p-6 animate-fade-in">
          <div className="flex items-center">
            <ExclamationCircleIcon className="h-6 w-6 text-red-500 mr-4 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-red-800">Alertas de Estoque Baixo</h3>
              <div className="mt-2 space-y-1">
                {data.alertas.map((alerta, idx) => (
                  <p key={idx} className="text-red-600 text-sm">
                    • {alerta.produto}: {alerta.estoque} unidades (mínimo: {alerta.minimo})
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gráficos e Tabelas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 hover-scale">
          <h2 className="text-xl font-semibold mb-6 text-gray-800">Produção vs Vendas (Últimos 7 dias)</h2>
          <ProducaoChart />
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 hover-scale">
          <h2 className="text-xl font-semibold mb-6 text-gray-800">Produtos em Destaque</h2>
          <TabelaProdutos produtos={data.produtos.slice(0, 5)} />
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6 hover-scale transition-all font-medium">
          <div className="flex items-center justify-center gap-3">
            <CubeIcon className="h-6 w-6" />
            <span>Registrar Produção</span>
          </div>
        </button>
        
        <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6 hover-scale transition-all font-medium">
          <div className="flex items-center justify-center gap-3">
            <ShoppingCartIcon className="h-6 w-6" />
            <span>Registrar Venda</span>
          </div>
        </button>
        
        <button className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6 hover-scale transition-all font-medium">
          <div className="flex items-center justify-center gap-3">
            <div className="h-6 w-6">📊</div>
            <span>Ver Relatórios</span>
          </div>
        </button>
      </div>
    </div>
  );
}

