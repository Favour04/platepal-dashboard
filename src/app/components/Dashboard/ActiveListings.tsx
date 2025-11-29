import { ArrowRight } from 'lucide-react';
import { StatusBadge } from '@/components/ui/StatusBadge';

const mockListings = [
  { id: 1, title: 'Freshly Baked Bread (3 loaves)', status: 'Active' },
  { id: 2, title: 'Vegetable Medley (5kg)', status: 'Matched' },
  { id: 3, title: 'Canned Goods Donation', status: 'Completed' },
];

export function ActiveListings() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg h-full flex flex-col">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Active Listings</h3>
      <ul className="space-y-3 flex-grow">
        {mockListings.map((listing) => (
          <li key={listing.id} className="flex justify-between items-center p-3 border-b last:border-b-0">
            <span className="text-sm text-gray-700 truncate">{listing.title}</span>
            <StatusBadge status={listing.status as any} />
          </li>
        ))}
      </ul>
      <div className="pt-4 border-t mt-auto">
        <a href="/dashboard/share-food" className="text-indigo-600 text-sm font-medium flex items-center hover:text-indigo-700">
            View All Listings
            <ArrowRight className="w-4 h-4 ml-1" />
        </a>
      </div>
    </div>
  );
}