'use client';

import { useState, useEffect } from 'react';
import { 
  PlusIcon, 
  CubeIcon, 
  UserIcon,
  DocumentTextIcon
} from '@heroicons/react/outline';
import { producaoAPI, produtosAPI } from '@/lib/api';
import StatsCard from '../components/StatsCard';
import Sidebar from '../components/Sidebar';

interface Produto {
  id: string;
  nome: string;
}

interface Producao {
  id: string;
  quantidade: number;
  data: string;
  funcionario: string;
  observacao: string;
  produto: Produto;
}

export default function ProducaoPage() {
  const [producoes, setProducoes] = useState<Producao[]>([]);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [hojeProducao, setHojeProducao] = useState(0);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    produtoId: '',
    quantidade: '',
    funcionario: '',
    observacao: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      const [produtosResp, producaoResp, hojeResp] = await Promise.all([
        produtosAPI.listar(),
        producaoAPI.listar(),
        producaoAPI.listarHoje()
      ]);
      
      setProdutos(produtosResp.data);
      setProducoes(producaoResp.data);
      setHojeProducao(hojeResp.data.reduce((sum: number, p: Producao) => sum + p.quantidade, 0));
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await producaoAPI.criar(form);
      setForm({produtoId: '', quantidade: '', funcionario: '', observacao: ''});
      carregarDados();
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.erro || 'Erro ao registrar produção');
    }
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Sidebar />
      <div className="ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-800 to-indigo-800 bg-clip-text text-transparent">
            📦 Produção
          </h1>
          <p className="text-gray-600 mt-2">Gerencie o registro de produção diária</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Hoje"
            value={`${hojeProducao} un`}
            icon={<CubeIcon className="h-8 w-8" />}
            color="blue"
          />
          <StatsCard
            title="Total Registrado"
            value={producoes.reduce((sum, p) => sum + p.quantidade, 0)}
            icon={<CubeIcon className="h-8 w-8" />}
            color="purple"
          />
          <StatsCard
            title="Produtos Disponíveis"
            value={produtos.length}
            icon={<CubeIcon className="h-8 w-8" />}
            color="green"
          />
        </div>

        {/* Form Registrar */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 glass-morphism">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <PlusIcon className="h-8 w-8 text-green-500" />
            Registrar Nova Produção
          </h2>
          
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <p className="text-red-700">{error}</p>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Produto *
              </label>
              <select 
                value={form.produtoId} 
                onChange={(e) => setForm({...form, produtoId: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              >
                <option value="">Selecione um produto</option>
                {produtos.map((produto) => (
                  <option key={produto.id} value={produto.id}>
                    {produto.nome}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantidade *
              </label>
              <input 
                type="number" 
                value={form.quantidade}
                onChange={(e) => setForm({...form, quantidade: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
                min="1"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Funcionário
              </label>
              <input 
                type="text" 
                value={form.funcionario}
                onChange={(e) => setForm({...form, funcionario: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Nome do funcionário (opcional)"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Observação
              </label>
              <textarea 
                value={form.observacao}
                onChange={(e) => setForm({...form, observacao: e.target.value})}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-vertical"
                placeholder="Detalhes da produção (opcional)"
              />
            </div>

            <button 
              type="submit"
              className="md:col-span-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-2xl text-lg shadow-xl hover-scale transition-all duration-200 flex items-center justify-center gap-2 md:col-span-1"
            >
              <CubeIcon className="h-6 w-6" />
              Registrar Produção
            </button>
          </form>
        </div>

        {/* Lista de Produções */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden glass-morphism">
          <div className="p-6 border-b bg-gradient-to-r from-gray-50 to-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              <DocumentTextIcon className="h-8 w-8 text-indigo-600" />
              Histórico de Produção
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                <tr>
                  <th className="p-4 text-left font-semibold rounded-tl-xl">Data/Hora</th>
                  <th className="p-4 text-left font-semibold">Produto</th>
                  <th className="p-4 text-right font-semibold">Quantidade</th>
                  <th className="p-4 text-left font-semibold">Funcionário</th>
                  <th className="p-4 text-left font-semibold rounded-tr-xl">Observação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {producoes.slice(0, 10).map((producao) => (
                  <tr key={producao.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-gray-900">
                        {new Date(producao.data).toLocaleString('pt-BR')}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
                        {producao.produto.nome}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <span className="font-bold text-2xl text-green-600">
                        {producao.quantidade.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">un</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center">
                        <UserIcon className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="font-medium text-gray-900">
                          {producao.funcionario || 'N/I'}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-gray-600 max-w-xs truncate">
                        {producao.observacao || '-'}
                      </span>
                    </td>
                  </tr>
                ))}
                {producoes.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-12 text-center text-gray-500">
                      <CubeIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Nenhuma produção registrada ainda</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
