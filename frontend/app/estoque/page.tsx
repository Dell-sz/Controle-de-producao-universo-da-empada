'use client';

import { useState, useEffect } from 'react';
import { 
// Heroicons replaced with emojis
import { estoqueAPI, produtosAPI } from '@/lib/api';
import StatsCard from '../components/StatsCard';
import Sidebar from '../components/Sidebar';

interface Estoque {
  produtoId: string;
  nome: string;
  categoria: string;
  precoVenda: number;
  estoqueMinimo: number;
  totalProduzido: number;
  totalVendido: number;
  totalPerdido: number;
  estoqueAtual: number;
}

export default function EstoquePage() {
  const [estoque, setEstoque] = useState<Estoque[]>([]);
  const [alertas, setAlertas] = useState<Estoque[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    carregarEstoque();
  }, []);

  const carregarEstoque = async () => {
    try {
      const [estoqueResp, alertasResp] = await Promise.all([
        estoqueAPI.listar(),
        estoqueAPI.alertas()
      ]);
      
      setEstoque(estoqueResp.data);
      setAlertas(alertasResp.data);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const totalEstoque = estoque.reduce((sum, item) => sum + item.estoqueAtual, 0);
  const produtosBaixo = alertas.length;
  const valorEstoque = estoque.reduce((sum, item) => sum + (item.estoqueAtual * item.precoVenda), 0);

  if (loading) return <div>Carregando...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Sidebar />
      <div className="ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            📦 Estoque
          </h1>
          <p className="text-gray-600 mt-2">Controle total do estoque em tempo real</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Estoque"
            value={`${totalEstoque.toLocaleString()} un`}
            icon={<span className="text-2xl">📋</span>}
            color="blue"
          />
          <StatsCard
            title="Valor Estoque"
            value={`R$ ${valorEstoque.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`}
            icon={<span className="text-2xl">📊</span>}
            color="purple"
          />
          <StatsCard
            title="Alertas Estoque Baixo"
            value={produtosBaixo}
            icon={<span className="text-2xl">⚠️</span>}
            color="yellow"
            trend={produtosBaixo}
          />
        </div>

        {/* Alertas */}
        {alertas.length > 0 && (
          <div className="mb-8 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-6 animate-pulse">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-yellow-400 rounded-xl">
                <span className="text-2xl text-white">⚠️</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-yellow-900">⚠️ Estoque Baixo</h2>
                <p className="text-yellow-800">Estes produtos estão abaixo do mínimo</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {alertas.map((alerta) => (
                <div key={alerta.produtoId} className="bg-white rounded-xl p-6 shadow-md border border-yellow-200 hover:shadow-xl transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-bold text-lg text-gray-900">{alerta.nome}</h3>
                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-bold">
                      {alerta.estoqueAtual} un
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mínimo:</span>
                      <span className="font-semibold text-orange-700">{alerta.estoqueMinimo} un</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Produzido:</span>
                      <span className="text-green-600 font-semibold">{alerta.totalProduzido} un</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Vendido:</span>
                      <span className="text-blue-600 font-semibold">{alerta.totalVendido} un</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Perdido:</span>
                      <span className="text-red-600 font-semibold">{alerta.totalPerdido} un</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tabela Completa */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden glass-morphism">
          <div className="p-6 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              <span className="text-2xl text-blue-600">📊</span>
              Estoque Completo
            </h2>
            <p className="text-gray-600 mt-1">Visualização detalhada de todos os produtos</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                <tr>
                  <th className="p-4 text-left font-semibold rounded-tl-xl">Produto</th>
                  <th className="p-4 text-left font-semibold">Categoria</th>
                  <th className="p-4 text-right font-semibold">Estoque Atual</th>
                  <th className="p-4 text-right font-semibold">Produzido</th>
                  <th className="p-4 text-right font-semibold">Vendido</th>
                  <th className="p-4 text-right font-semibold">Perdido</th>
                  <th className="p-4 text-right font-semibold rounded-tr-xl">Valor Estoque</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {estoque.map((item) => {
                  const isBaixo = item.estoqueAtual < item.estoqueMinimo;
                  return (
                    <tr key={item.produtoId} className={`hover:bg-gray-50 transition-colors ${isBaixo ? 'bg-red-50 border-l-4 border-red-400' : ''}`}>
                      <td className="p-4 font-medium text-gray-900">
                        {item.nome}
                      </td>
                      <td className="p-4">
                        <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                          {item.categoria}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <span className={`text-2xl font-bold ${isBaixo ? 'text-red-600' : 'text-green-600'}`}>
                          {item.estoqueAtual.toLocaleString()}
                        </span>
                        <span className={`text-sm block ${isBaixo ? 'text-red-500' : 'text-green-500'}`}>
                          Mín: {item.estoqueMinimo}
                        </span>
                      </td>
                      <td className="p-4 text-right text-green-600 font-semibold">
                        {item.totalProduzido.toLocaleString()}
                      </td>
                      <td className="p-4 text-right text-blue-600 font-semibold">
                        {item.totalVendido.toLocaleString()}
                      </td>
                      <td className="p-4 text-right text-red-600 font-semibold">
                        {item.totalPerdido.toLocaleString()}
                      </td>
                      <td className="p-4 text-right font-bold text-indigo-700">
                        R$ {(item.estoqueAtual * item.precoVenda).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                      </td>
                    </tr>
                  );
                })}
                {estoque.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-12 text-center text-gray-500">
                      <span className="text-4xl mx-auto mb-4 opacity-50">📋</span>
                      <p>Nenhum produto cadastrado. Crie produtos primeiro!</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {error && (
          <div className="mt-8 p-6 bg-red-50 border border-red-200 rounded-2xl">
            <p className="text-red-700">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
