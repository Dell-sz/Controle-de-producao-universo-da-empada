'use client';

interface Produto {
  id: string;
  nome: string;
  categoria: string;
  precoVenda: number;
}

interface TabelaProdutosProps {
  produtos: Produto[];
}

export default function TabelaProdutos({ produtos }: TabelaProdutosProps) {
  const getCategoriaBadge = (categoria: string) => {
    const colors = {
      FRITO: 'bg-yellow-100 text-yellow-800',
      ASSADO: 'bg-orange-100 text-orange-800',
      EMPADA: 'bg-purple-100 text-purple-800',
    };
    return colors[categoria as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  if (produtos.length === 0) {
    return (
      <div className="text-center py-8">
        <ArchiveIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">Nenhum produto cadastrado</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produto</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoria</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preço</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {produtos.map((produto) => (
            <tr key={produto.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{produto.nome}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoriaBadge(produto.categoria)}`}>
                  {produto.categoria}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                R$ {produto.precoVenda.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
