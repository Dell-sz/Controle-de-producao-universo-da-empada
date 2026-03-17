'use client';

import { useState, useEffect } from 'react';
import { 
// Heroicons replaced with emojis
import { vendasAPI, produtosAPI } from '@/lib/api';
import StatsCard from '../components/StatsCard';
import Sidebar from '../components/Sidebar';

interface Produto {
  id: string;
  nome: string;
  precoVenda: number;
}

interface ItemVenda {
  produtoId: string;
  quantidade: number;
  precoUnitario: number;
  produto?: Produto;
}

interface Venda {
  id: string;
  data: string;
  valorTotal: number;
  formaPagamento: string;
  itens: ItemVenda[];
}

export default function VendasPage() {
  const [vendas, setVendas] = useState<Venda[]>([]);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [hojeVendas, setHojeVendas] = useState(0);
  const [totalHoje, setTotalHoje] = useState(0);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    valorTotal: '',
    formaPagamento: 'PIX' as 'PIX' | 'CARTAO' | 'DINHEIRO',
    observacao: '',
    itens: [] as ItemVenda[]
  });
  const [error, setError] = useState('');
  const [novoItem, setNovoItem] = useState({produtoId: '', quantidade: '', precoUnitario: ''});

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      const [produtosResp, vendasResp, hojeResp] = await Promise.all([
        produtosAPI.listar(),
        vendasAPI.listar(),
        vendasAPI.listarHoje()
      ]);
      
      setProdutos(produtosResp.data);
      setVendas(vendasResp.data);
      const totalHojeValue = hojeResp.data.reduce((sum: number, v: Venda) => sum + v.valorTotal, 0);
      const countHoje = hojeResp.data.length;
      setHojeVendas(countHoje);
      setTotalHoje(totalHojeValue);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const addItem = () => {
    if (novoItem.produtoId && novoItem.quantidade && novoItem.precoUnitario) {
      setForm({
        ...form,
        itens: [...form.itens, {
          produtoId: novoItem.produtoId,
          quantidade: parseInt(novoItem.quantidade),
          precoUnitario: parseFloat(novoItem.precoUnitario)
        }]
      });
      setNovoItem({produtoId: '', quantidade: '', precoUnitario: ''});
    }
  };

  const removeItem = (index: number) => {
    const newItens = form.itens.filter((_, i) => i !== index);
    setForm({...form, itens: newItens});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await vendasAPI.criar(form);
      setForm({valorTotal: '', formaPagamento: 'PIX', observacao: '', itens: []});
      carregarDados();
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.erro || 'Erro ao registrar venda');
    }
  };

  const calcularTotalItens = () => {
    return form.itens.reduce((sum, item) => sum + (item.quantidade * item.precoUnitario), 0);
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Sidebar />
      <div className="ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
            💰 Vendas
          </h1>
          <p className="text-gray-600 mt-2">Registre vendas e acompanhe faturamento</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Vendas Hoje"
            value={hojeVendas}
            icon={<span className="text-2xl">🛒</span>}
            color="green"
          />
          <StatsCard
            title="Faturamento Hoje"
            value={`R$ ${totalHoje.toFixed(2)}`}
            icon={<span className="text-2xl">💳</span>}
            color="emerald"
          />
          <StatsCard
            title="Total Vendas"
            value={vendas.length}
            icon={<span className="text-2xl">🛒</span>}
            color="blue"
          />
        </div>

        {/* Form Venda */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 glass-morphism">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="text-2xl text-emerald-500">➕</span>
            Registrar Nova Venda
          </h2>
          
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Itens da venda */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Itens da Venda *
              </label>
              
              {/* Add Item */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-xl">
                <select 
                  value={novoItem.produtoId}
                  onChange={(e) => setNovoItem({...novoItem, produtoId: e.target.value})}
                  className="p-3 border rounded-xl focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Produto</option>
                  {produtos.map(p => (
                    <option key={p.id} value={p.id}>{p.nome} - R$ {p.precoVenda}</option>
                  ))}
                </select>
                <input 
                  type="number"
                  placeholder="Qtd"
                  value={novoItem.quantidade}
                  onChange={(e) => setNovoItem({...novoItem, quantidade: e.target.value})}
                  className="p-3 border rounded-xl focus:ring-2 focus:ring-emerald-500"
                  min="1"
                />
                <input 
                  type="number"
                  placeholder="Preço un"
                  value={novoItem.precoUnitario}
                  onChange={(e) => setNovoItem({...novoItem, precoUnitario: e.target.value})}
                  className="p-3 border rounded-xl focus:ring-2 focus:ring-emerald-500"
                  step="0.01"
                  min="0"
                />
                <button 
                  type="button"
                  onClick={addItem}
                  className="bg-emerald-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-emerald-600 md:col-span-3"
                >
                  + Adicionar Item
                </button>
              </div>

              {/* Lista itens */}
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {form.itens.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-indigo-50 rounded-xl">
                    <div className="flex items-center gap-3 flex-1">
                      <span className="font-medium">{produtos.find(p => p.id === item.produtoId)?.nome || 'N/I'}</span>
                      <span className="text-sm text-gray-500">x{item.quantidade}</span>
                      <span className="text-sm font-mono">R$ {item.precoUnitario.toFixed(2)}</span>
                    </div>
                    <span className="font-bold text-lg text-emerald-600">
                      R$ {(item.quantidade * item.precoUnitario).toFixed(2)}
                    </span>
                    <button 
                      type="button"
                      onClick={() => removeItem(idx)}
                      className="ml-4 p-2 text-red-500 hover:text-red-700 hover-scale"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                {form.itens.length === 0 && (
                  <p className="text-gray-500 text-center py-8 italic">
                    Nenhum item adicionado. Selecione produtos acima.
                  </p>
                )}
              </div>
              {form.itens.length > 0 && (
                <div className="mt-4 p-4 bg-emerald-50 border rounded-xl">
                  <div className="flex justify-between items-center text-sm font-bold">
                    <span>Total Itens:</span>
                    <span className="text-emerald-700 text-lg">R$ {calcularTotalItens().toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Forma de Pagamento *
                </label>
                <select 
                  value={form.formaPagamento}
                  onChange={(e) => setForm({...form, formaPagamento: e.target.value as any})}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500"
                  required
                >
                  <option value="PIX">PIX</option>
                  <option value="CARTAO">Cartão</option>
                  <option value="DINHEIRO">Dinheiro</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor Total *
                </label>
                <input 
                  type="number"
                  value={form.valorTotal}
                  onChange={(e) => setForm({...form, valorTotal: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 text-right"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Observação
              </label>
              <textarea 
                value={form.observacao}
                onChange={(e) => setForm({...form, observacao: e.target.value})}
                rows={2}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 resize-none"
                placeholder="Observações da venda (opcional)"
              />
            </div>

            <button 
              type="submit" 
              disabled={form.itens.length === 0}
              className="md:col-span-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-8 rounded-2xl text-lg shadow-xl hover-scale transition-all disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <span className="text-xl">🛒</span>
              Finalizar Venda
            </button>
          </form>
        </div>

        {/* Lista Vendas */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden glass-morphism">
          <div className="p-6 border-b bg-gradient-to-r from-emerald-50 to-green-50">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              <span className="text-2xl text-emerald-600">📄</span>
              Histórico de Vendas (últimas 10)
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-emerald-500 to-green-600 text-white">
                <tr>
                  <th className="p-4 text-left font-semibold rounded-tl-xl">Data</th>
                  <th className="p-4 text-left font-semibold">Itens</th>
                  <th className="p-4 text-right font-semibold">Valor</th>
                  <th className="p-4 text-left font-semibold">Pagamento</th>
                  <th className="p-4 text-left font-semibold rounded-tr-xl">Observação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {vendas.slice(0, 10).map((venda) => (
                  <tr key={venda.id} className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => {/* view detail */}}>
                    <td className="p-4">
                      <div className="font-medium text-gray-900">
                        {new Date(venda.data).toLocaleDateString('pt-BR')}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(venda.data).toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {venda.itens.slice(0, 3).map((item, idx) => (
                          <span key={idx} className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs">
                            {item.produto?.nome} x{item.quantidade}
                          </span>
                        ))}
                        {venda.itens.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                            +{venda.itens.length - 3} itens
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <span className="text-2xl font-bold text-emerald-600">
                        R$ {venda.valorTotal.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {venda.formaPagamento || 'N/I'}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-gray-600 max-w-xs truncate block">
                        {venda.observacao || '-'}
                      </span>
                    </td>
                  </tr>
                ))}
                {vendas.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-12 text-center text-gray-500">
                      <span className="text-4xl mx-auto mb-4 opacity-50">🛒</span>
                      <p>Nenhuma venda registrada ainda</p>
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

const calcularTotalItens = () => {
  return 0; // Dummy
};
