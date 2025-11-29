import { Handshake, DollarSign, Utensils } from 'lucide-react';

const mockActivity = [
  { type: 'share', description: 'Listed 10kg of apples for donation.', date: '2 hours ago', icon: Utensils, iconColor: 'text-green-500' },
  { type: 'donate', description: 'Made a $20 one-time donation.', date: 'Yesterday', icon: DollarSign, iconColor: 'text-amber-500' },
  { type: 'team', description: 'Joined the "Community Heroes" team.', date: '2 days ago', icon: Handshake, iconColor: 'text-blue-500' },
];

export function RecentActivityFeed() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
      <ul className="space-y-4">
        {mockActivity.map((activity, index) => (
          <li key={index} className="flex items-start">
            <div className={`p-2 rounded-full bg-gray-100 mr-3 ${activity.iconColor}`}>
              <activity.icon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm text-gray-700">{activity.description}</p>
              <span className="text-xs text-gray-500">{activity.date}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}