'use client';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'orange' | 'rose' | 'emerald';
  trend?: number;
}

const colorClasses = {
  blue: 'from-blue-500 to-blue-600',
  green: 'from-green-500 to-green-600',
  yellow: 'from-yellow-500 to-yellow-600',
  red: 'from-red-500 to-red-600',
  purple: 'from-purple-500 to-purple-600',
  orange: 'from-orange-500 to-orange-600',
  rose: 'from-rose-500 to-rose-600',
  emerald: 'from-emerald-500 to-emerald-600',
};

export default function StatsCard({ title, value, icon, color, trend }: StatsCardProps) {
  return (
    <div className={`bg-gradient-to-r ${colorClasses[color]} rounded-2xl shadow-xl p-6 text-white hover-scale animate-fade-in glass-morphism`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm opacity-90 mb-1">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
          {trend !== undefined && (
            <p className={`text-sm mt-2 ${trend >= 0 ? 'text-green-200' : 'text-red-200'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% em relação a ontem
            </p>
          )}
        </div>
        <div className="bg-white bg-opacity-20 p-3 rounded-lg">
          {icon}
        </div>
      </div>
    </div>
  );
}
