'use client';

interface Produto {
  id: string;
  nome: string;
  categoria: string;
  precoVenda: number;
  estoqueMinimo?: number;
}

interface TabelaProdutosProps {
  produtos: Produto[];
  showEstoque?: boolean;
}

export default function TabelaProdutos({ produtos, showEstoque = false }: TabelaProdutosProps) {
  const getCategoriaBadge = (categoria: string) => {
    const colors: Record<string, string> = {
      FRITO: 'bg-yellow-100 text-yellow-800',
      ASSADO: 'bg-orange-100 text-orange-800',
      EMPADA: 'bg-purple-100 text-purple-800',
    };
    return colors[categoria] || 'bg-gray-100 text-gray-800';
  };

  const getCategoriaIcon = (categoria: string) => {
    const icons: Record<string, string> = {
      FRITO: '🍗',
      ASSADO: '🥩',
      EMPADA: '🥟',
    };
    return icons[categoria] || '📦';
  };

  if (!produtos || produtos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <span className="text-4xl mb-2">📭</span>
        <p>Nenhum produto cadastrado</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Produto</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Categoria</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Preço</th>
            {showEstoque && (
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Estoque Mínimo</th>
            )}
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto) => (
            <tr key={produto.id} className="border-b hover:bg-gray-50 transition-colors">
              <td className="py-3 px-4 text-sm text-gray-800">
                <div className="flex items-center gap-2">
                  <span>{getCategoriaIcon(produto.categoria)}</span>
                  {produto.nome}
                </div>
              </td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoriaBadge(produto.categoria)}`}>
                  {produto.categoria}
                </span>
              </td>
              <td className="py-3 px-4 text-sm text-gray-800">
                R$ {produto.precoVenda?.toFixed(2) || '0.00'}
              </td>
              {showEstoque && (
                <td className="py-3 px-4 text-sm text-gray-800">
                  {produto.estoqueMinimo || 10}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
