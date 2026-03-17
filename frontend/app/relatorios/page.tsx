'use client';

import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { 
  ChartBarIcon,
  TrendingUpIcon,
  CurrencyDollarIcon,
  CubeIcon
} from '@heroicons/react/outline';

export default function RelatoriosPage() {
  const [activeTab, setActiveTab] = useState('producao');

  const tabs = [
    { id: 'producao', label: 'Produção', icon: CubeIcon },
    { id: 'vendas', label: 'Vendas', icon: CurrencyDollarIcon },
    { id: 'estoque', label: 'Estoque', icon: TrendingUpIcon },
    { id: 'perdas', label: 'Perdas', icon: ChartBarIcon }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Sidebar />
      <div className="ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            📊
            Relatórios
          </h1>
          <p className="text-gray-600 mt-2">Análises e gráficos detalhados</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-xl mb-8 glass-morphism overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-1">
            <nav className="flex space-x-1 rounded-xl bg-transparent">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg transition-all group ${
                    activeTab === tab.id
                      ? 'bg-white text-indigo-700 shadow-md'
                      : 'text-white hover:text-white hover:bg-white hover:bg-opacity-20'
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Conteúdo por Tab */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Gráfico Principal */}
          <div className="bg-white rounded-2xl shadow-xl p-8 glass-morphism h-[500px]">
            <h3 className="text-xl font-bold mb-6 text-gray-800 capitalize">
              Gráfico {activeTab.replace('_', ' ')}
            </h3>
            <div className="h-full bg-gradient-to-br from-gray-50 to-slate-100 rounded-xl flex items-center justify-center">
              <div className="text-center text-gray-500">
                <ChartBarIcon className="h-24 w-24 mx-auto mb-4 opacity-30" />
                <p>Gráfico interativo em desenvolvimento</p>
                <p className="text-sm mt-1 opacity-75">
                  Chart.js + React Charts (próximas fases)
                </p>
              </div>
            </div>
          </div>

          {/* Métricas */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                  <CubeIcon className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm opacity-90">Total {activeTab === 'producao' ? 'Produzido' : 'Vendas'}</p>
                  <p className="text-3xl font-bold">1.250 un</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                  <CurrencyDollarIcon className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm opacity-90">Faturamento</p>
                  <p className="text-3xl font-bold">R$ 2.450,00</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                  <TrendingUpIcon className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm opacity-90">Crescimento</p>
                  <p className="text-3xl font-bold text-green-300">+18%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabela Dados Brutos */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl overflow-hidden glass-morphism">
          <div className="p-6 border-b bg-gradient-to-r from-gray-50 to-slate-100">
            <h3 className="text-xl font-bold text-gray-800 capitalize">
              Dados {activeTab.replace('_', ' ')}
            </h3>
          </div>
          <div className="p-6 text-center text-gray-500 py-12">
            <ChartBarIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p>Tabela detalhada em desenvolvimento</p>
            <p className="text-sm mt-1 opacity-75">
              Export CSV/PDF + filtros avançados (próximas fases)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
