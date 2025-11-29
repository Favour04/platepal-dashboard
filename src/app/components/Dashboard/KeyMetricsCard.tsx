import { type LucideIcon } from 'lucide-react';
import React from 'react';

interface KeyMetricsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  colorClass: string;
}

/**
 * A reusable card for displaying a single key performance indicator.
 */
export function KeyMetricsCard({ title, value, icon: Icon, colorClass }: KeyMetricsCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 transition duration-300 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`p-2 rounded-full ${colorClass} bg-opacity-20`}>
          <Icon className={`w-5 h-5 ${colorClass}`} />
        </div>
      </div>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}