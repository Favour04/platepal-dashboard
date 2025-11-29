import {
  LayoutDashboard,
  UtensilsCrossed,
  HandCoins,
  Users,
  ListOrdered,
  User,
  Menu,
  X,
} from 'lucide-react';
import { NavLink } from '@/components/ui/NavLink';
import { useState } from 'react';

// Define the navigation items
const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/share-food', label: 'Share Food', icon: UtensilsCrossed },
  { href: '/dashboard/donate', label: 'Donate', icon: HandCoins },
  { href: '/dashboard/teams', label: 'My Pal Teams', icon: Users },
  { href: '/dashboard/activity', label: 'My Activity', icon: ListOrdered },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  // Common classes for the sidebar container
  const sidebarClasses =
    'flex flex-col flex-shrink-0 w-64 border-r border-gray-200 bg-white transition-transform duration-300 ease-in-out';
  
  // Classes for mobile visibility
  const mobileOverlayClasses = isOpen ? 'fixed inset-0 bg-black/50 z-30 lg:hidden' : 'hidden';
  const mobileSidebarClasses = isOpen
    ? 'fixed inset-y-0 left-0 transform translate-x-0 z-40'
    : 'fixed inset-y-0 left-0 transform -translate-x-full z-40';

  return (
    <>
      {/* Mobile Overlay */}
      <div className={mobileOverlayClasses} onClick={() => setIsOpen(false)} />

      {/* Desktop Sidebar (Always visible) */}
      <aside className={`${sidebarClasses} hidden lg:flex`}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar (Toggled) */}
      <aside className={`${sidebarClasses} lg:hidden ${mobileSidebarClasses}`}>
        <div className="flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-indigo-700">PlatePal</h1>
          <button onClick={() => setIsOpen(false)} className="p-2 text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        <SidebarContent />
      </aside>

      {/* Mobile Menu Button (Only visible on small screens) */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-20 p-2 rounded-full bg-white shadow-md"
      >
        <Menu className="w-6 h-6 text-gray-700" />
      </button>
    </>
  );
}

// Reusable content for both mobile and desktop views
function SidebarContent() {
    return (
        <div className="flex flex-col h-full p-4">
            <div className="p-4 hidden lg:block">
                <h1 className="text-2xl font-bold text-indigo-700">PlatePal</h1>
            </div>
            <nav className="space-y-1 mt-6">
                {navItems.map((item) => (
                    <NavLink key={item.href} {...item} />
                ))}
            </nav>
            {/* Future Footer/Logout can go here */}
            <div className="mt-auto pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400">© 2025 PlatePal</p>
            </div>
        </div>
    );
}