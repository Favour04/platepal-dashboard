import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type LucideIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

interface NavLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
}

export function NavLink({ href, icon: Icon, label }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  const baseClasses = 'flex items-center p-3 rounded-xl transition-colors';
  const activeClasses = 'bg-indigo-100 text-indigo-700 font-semibold';
  const inactiveClasses = 'text-gray-600 hover:bg-gray-100';

  return (
    <Link
      href={href}
      className={twMerge(baseClasses, isActive ? activeClasses : inactiveClasses)}
    >
      <Icon className="w-5 h-5 mr-3" />
      <span className="text-sm">{label}</span>
    </Link>
  );
}