'use client';

import { useSession } from 'next-auth/react';
import { Bell, UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  const { data: session } = useSession();
  const userName = session?.user?.name || 'Guest User';
  const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-6 bg-white border-b border-gray-200 shadow-sm">
      
      {/* Spacer to align with content when Sidebar is open */}
      <div className="hidden lg:block">
        <h2 className="text-xl font-medium text-gray-800">Dashboard</h2>
      </div>
      <div className="lg:hidden text-lg font-bold text-indigo-700">PlatePal</div>

      <div className="flex items-center space-x-4">
        
        {/* Primary CTA Button */}
        <Link
          href="/dashboard/share-food"
          className="flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 transition-colors"
        >
          <UtensilsCrossed className="w-4 h-4 mr-2" />
          + Share Food
        </Link>
        
        {/* Notifications Bell */}
        <button className="p-2 rounded-full text-gray-500 hover:text-indigo-600 hover:bg-gray-100 transition-colors relative">
          <Bell className="w-5 h-5" />
          {/* Example notification badge */}
          <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        {/* User Avatar/Name */}
        <div className="flex items-center space-x-3 cursor-pointer group">
          {/* Avatar */}
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-500 text-white font-semibold text-xs">
            {userInitials}
          </div>
          <span className="text-sm font-medium text-gray-700 hidden sm:block">
            {userName}
          </span>
        </div>
      </div>
    </header>
  );
}