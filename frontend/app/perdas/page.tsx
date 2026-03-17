'use client';

import { useEffect, useState } from 'react';

export default function PerdasPage() {
  const [perdas, setPerdas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulação de dados por enquanto
    setTimeout(() => {
      setPerdas([]);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-800"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Perdas</h1>
        <p className="text-gray-600 mt-1">Registro de perdas e quebras</p>
      </div>

      {/* Botão Nova Perda */}
      <div className="mb-6">
        <button className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform">
          + Registrar Perda
        </button>
      </div>

      {/* Lista de Perdas */}
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <p className="text-center text-gray-500 py-8">Nenhuma perda registrada</p>
      </div>
    </div>
  );
}
