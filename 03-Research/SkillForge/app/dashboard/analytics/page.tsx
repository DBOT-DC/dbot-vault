'use client';

import SellerSidebar from '@/components/SellerSidebar';

const mockSalesData = [
  { date: '2026-03-10', sales: 12 },
  { date: '2026-03-11', sales: 19 },
  { date: '2026-03-12', sales: 8 },
  { date: '2026-03-13', sales: 24 },
  { date: '2026-03-14', sales: 31 },
  { date: '2026-03-15', sales: 18 },
  { date: '2026-03-16', sales: 22 },
];

const mockTopItems = [
  { name: 'AI Prompt Pack Vol. 1', sales: 45, revenue: 1304.55, rating: 4.9 },
  { name: 'Copywriting Skill Bundle', sales: 32, revenue: 1599.68, rating: 4.7 },
  { name: 'Code Review Agent', sales: 28, revenue: 2239.72, rating: 4.8 },
  { name: 'SEO Master Prompt', sales: 21, revenue: 419.79, rating: 4.6 },
  { name: 'Social Media Templates', sales: 18, revenue: 629.82, rating: 4.5 },
];

const mockTrafficSources = [
  { source: 'Direct', visits: 1240, percentage: 42 },
  { source: 'Search', visits: 890, percentage: 30 },
  { source: 'Social', visits: 520, percentage: 18 },
  { source: 'Referral', visits: 290, percentage: 10 },
];

const mockGeoData = [
  { country: 'United States', users: 1240, percentage: 45 },
  { country: 'United Kingdom', users: 420, percentage: 15 },
  { country: 'Germany', users: 310, percentage: 11 },
  { country: 'Canada', users: 280, percentage: 10 },
  { country: 'Australia', users: 190, percentage: 7 },
  { country: 'Other', users: 320, percentage: 12 },
];

export default function AnalyticsPage() {
  const maxSales = Math.max(...mockSalesData.map(d => d.sales));

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#0F0F0F' }}>
      <SellerSidebar />
      
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-white mb-8">Analytics</h1>

        {/* Sales Over Time */}
        <div className="rounded-xl p-6 mb-8" style={{ backgroundColor: '#1A1A1A' }}>
          <h2 className="text-xl font-semibold text-white mb-6">Sales Over Time</h2>
          <div className="flex items-end justify-between h-48 gap-2">
            {mockSalesData.map((item) => (
              <div key={item.date} className="flex flex-col items-center flex-1">
                <div
                  className="w-full rounded-t-md transition-all hover:opacity-80"
                  style={{
                    height: `${(item.sales / maxSales) * 100}%`,
                    backgroundColor: '#8B5CF6',
                    minHeight: '10px'
                  }}
                  title={`${item.sales} sales`}
                />
                <span className="text-gray-400 mt-2 text-xs">{item.date.slice(5)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Top Performing Items */}
          <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
            <h2 className="text-xl font-semibold text-white mb-6">Top Performing Items</h2>
            <div className="space-y-4">
              {mockTopItems.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#0F0F0F' }}>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-500 font-mono text-sm">#{index + 1}</span>
                    <div>
                      <p className="text-white font-medium">{item.name}</p>
                      <p className="text-gray-400 text-sm">⭐ {item.rating} • {item.sales} sales</p>
                    </div>
                  </div>
                  <span className="text-white font-semibold">${item.revenue.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Traffic Sources */}
          <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
            <h2 className="text-xl font-semibold text-white mb-6">Traffic Sources</h2>
            <div className="space-y-4">
              {mockTrafficSources.map((source) => (
                <div key={source.source}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white">{source.source}</span>
                    <span className="text-gray-400">{source.visits} visits ({source.percentage}%)</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ backgroundColor: '#0F0F0F' }}>
                    <div
                      className="h-2 rounded-full"
                      style={{ backgroundColor: '#8B5CF6', width: `${source.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Geographic Distribution */}
        <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
          <h2 className="text-xl font-semibold text-white mb-6">Geographic Distribution</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {mockGeoData.map((geo) => (
              <div key={geo.country} className="p-4 rounded-lg text-center" style={{ backgroundColor: '#0F0F0F' }}>
                <p className="text-white font-medium mb-1">{geo.country}</p>
                <p className="text-gray-400 text-sm">{geo.users} users</p>
                <p className="text-white font-semibold mt-2" style={{ color: '#8B5CF6' }}>{geo.percentage}%</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
