import React from 'react';

interface StatusBadgeProps {
  status: 'Active' | 'Matched' | 'Completed' | 'Canceled';
}

/**
 * A styled badge to indicate the status of a food listing.
 */
export function StatusBadge({ status }: StatusBadgeProps) {
  const baseClasses = 'inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium';
  
  let colorClasses = '';
  switch (status) {
    case 'Active':
      colorClasses = 'bg-green-100 text-green-800';
      break;
    case 'Matched':
      colorClasses = 'bg-blue-100 text-blue-800';
      break;
    case 'Completed':
      colorClasses = 'bg-indigo-100 text-indigo-800';
      break;
    case 'Canceled':
      colorClasses = 'bg-red-100 text-red-800';
      break;
    default:
      colorClasses = 'bg-gray-100 text-gray-800';
  }

  return <span className={`${baseClasses} ${colorClasses}`}>{status}</span>;
}