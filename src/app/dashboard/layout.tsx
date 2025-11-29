import { Sidebar } from '@/components/Layout/Sidebar';
import { Header } from '@/components/Layout/Header';
import AuthProvider from '@/components/Providers/SessionProvider';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    // AuthProvider is needed here for useSession() in the Header component
    // If you wrap your root layout (src/app/layout.tsx) with AuthProvider, you can omit it here.
    <AuthProvider>
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar is fixed/sticky on desktop, toggled on mobile */}
            <Sidebar />

            {/* Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
                <Header />
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    </AuthProvider>
  );
}