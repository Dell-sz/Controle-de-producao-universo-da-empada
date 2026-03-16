'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
    },
  },
};

const labels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

const data = {
  labels,
  datasets: [
    {
      label: 'Produção',
      data: [1200, 1900, 1500, 1800, 2100, 1600, 1400],
      backgroundColor: 'rgba(59, 130, 246, 0.8)',
    },
    {
      label: 'Vendas',
      data: [1100, 1700, 1400, 1600, 2000, 1500, 1300],
      backgroundColor: 'rgba(16, 185, 129, 0.8)',
    },
  ],
};

export default function ProducaoChart() {
  return (
    <div className="h-80">
      <Bar options={options} data={data} />
    </div>
  );
}
