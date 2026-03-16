'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  HomeIcon, 
  CubeIcon, 
  ShoppingCartIcon, 
  ChartBarIcon,
  DocumentReportIcon,
  ArchiveIcon,
  ClipboardListIcon
} from '@heroicons/react/outline';

const menuItems = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Produção', href: '/producao', icon: CubeIcon },
  { name: 'Vendas', href: '/vendas', icon: ShoppingCartIcon },
  { name: 'Estoque', href: '/estoque', icon: ArchiveIcon },
  { name: 'Produtos', href: '/produtos', icon: ClipboardListIcon },
  { name: 'Relatórios', href: '/relatorios', icon: DocumentReportIcon },
  { name: 'Perdas', href: '/perdas', icon: ChartBarIcon },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-gradient-to-b from-purple-800 to-indigo-900 text-white shadow-2xl">
      <div className="p-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span className="text-3xl">🥟</span>
          Universe da Empada
        </h1>
        <p className="text-sm text-purple-200 mt-1">Controle de Produção</p>
      </div>
      
      <nav className="mt-6">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-6 py-3 text-sm transition-all duration-200 ${
                isActive 
                  ? 'bg-white bg-opacity-20 border-l-4 border-yellow-400 text-white shadow-md' 
                  : 'text-purple-100 hover:bg-white hover:bg-opacity-10 hover:shadow-md'
              } hover-scale`}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-0 w-64 p-6">
        <div className="bg-white bg-opacity-10 rounded-lg p-4">
          <p className="text-xs text-purple-200">Versão 1.0.0</p>
          <p className="text-xs text-purple-200 mt-1">© 2024 Universe da Empada</p>
        </div>
      </div>
    </div>
  );
}
