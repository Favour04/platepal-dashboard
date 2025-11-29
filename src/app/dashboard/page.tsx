'use client';

import { useSession } from 'next-auth/react';
import { KeyMetricsCard } from '@/components/Dashboard/KeyMetricsCard';
import { Utensils, Heart, Users, DollarSign } from 'lucide-react';
import { ActiveListings } from '@/components/Dashboard/ActiveListings';
import { RecentActivityFeed } from '@/components/Dashboard/RecentActivity';
import { InteractiveMap } from '@/components/Dashboard/InteractiveMap';
import { useQuery } from '@tanstack/react-query';

// --- MOCK DATA/API CALLS ---
// In a real app, replace this with calls to your REST API using TanStack Query.
const fetchMetrics = async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
        mealsShared: 42,
        totalDonated: 1250.00,
        peopleHelped: 112,
        currentTeamGoal: '150 Meals'
    };
};
// ----------------------------

export default function OverviewPage() {
    const { data: session } = useSession();
    
    // Fetch dashboard metrics
    const { data: metrics, isLoading } = useQuery({
        queryKey: ['dashboardMetrics'],
        queryFn: fetchMetrics,
    });

    const userName = session?.user?.name || 'PlatePal User';
    
    // Show skeleton loading if data is loading
    if (isLoading) {
        return <div className="p-8">Loading dashboard...</div>;
    }

    return (
        <div className="space-y-8">
            {/* Welcome Banner */}
            <div className="bg-indigo-600 text-white p-6 md:p-8 rounded-xl shadow-xl">
                <h1 className="text-3xl font-bold">Welcome back, {userName.split(' ')[0]}! 👋</h1>
                <p className="mt-2 text-indigo-100">
                    Your commitment is making a real difference in the community.
                </p>
            </div>

            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <KeyMetricsCard
                    title="Meals Shared (This Month)"
                    value={metrics?.mealsShared || 0}
                    icon={Utensils}
                    colorClass="text-indigo-600"
                />
                <KeyMetricsCard
                    title="Total Amount Donated"
                    value={`$${metrics?.totalDonated.toFixed(2) || '0.00'}`}
                    icon={DollarSign}
                    colorClass="text-green-600"
                />
                <KeyMetricsCard
                    title="People Helped"
                    value={metrics?.peopleHelped || 0}
                    icon={Heart}
                    colorClass="text-red-600"
                />
                <KeyMetricsCard
                    title="Current Team Goal"
                    value={metrics?.currentTeamGoal || 'N/A'}
                    icon={Users}
                    colorClass="text-amber-600"
                />
            </div>

            {/* Quick Glance Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Active Listings & Recent Activity (Side-by-side or stacked) */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ActiveListings />
                        <RecentActivityFeed />
                    </div>
                    
                    {/* Interactive Google Map */}
                    <InteractiveMap />
                </div>
                
                {/* Placeholder for future sidebar widget or second map column */}
                <div className="hidden lg:block">
                    <div className="bg-white p-6 rounded-xl shadow-lg h-full border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-800">Team Progress</h3>
                        <p className="text-sm text-gray-500 mt-2">Team data and leaderboards will go here.</p>
                        {/* Example: A simple progress bar widget */}
                        <div className="mt-4 bg-gray-200 rounded-full h-2.5">
                            <div className="bg-blue-600 h-2.5 rounded-full w-[65%]" />
                        </div>
                        <p className="text-xs mt-1 text-gray-600">65% of the weekly goal achieved.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}