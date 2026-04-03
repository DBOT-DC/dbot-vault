'use client';

import { DollarSign, ShoppingCart, Star, TrendingUp } from 'lucide-react';
import DashboardStats from '@/components/DashboardStats';
import SellerSidebar from '@/components/SellerSidebar';

const mockStats = {
  totalSales: 156,
  revenue: 4520.50,
  itemsSold: 89,
  avgRating: 4.8,
};

const mockOrders = [
  { id: 'ORD-001', item: 'AI Prompt Pack Vol. 1', buyer: 'user1@email.com', amount: 29.99, date: '2026-03-16', status: 'completed' },
  { id: 'ORD-002', item: 'Copywriting Skill Bundle', buyer: 'user2@email.com', amount: 49.99, date: '2026-03-15', status: 'completed' },
  { id: 'ORD-003', item: 'SEO Master Prompt', buyer: 'user3@email.com', amount: 19.99, date: '2026-03-15', status: 'pending' },
  { id: 'ORD-004', item: 'Social Media Templates', buyer: 'user4@email.com', amount: 34.99, date: '2026-03-14', status: 'completed' },
  { id: 'ORD-005', item: 'Code Review Agent', buyer: 'user5@email.com', amount: 79.99, date: '2026-03-14', status: 'completed' },
];

const mockRevenueData = [
  { month: 'Oct', revenue: 1200 },
  { month: 'Nov', revenue: 1800 },
  { month: 'Dec', revenue: 2100 },
  { month: 'Jan', revenue: 1650 },
  { month: 'Feb', revenue: 2400 },
  { month: 'Mar', revenue: 3200 },
];

export default function DashboardPage() {
  const maxRevenue = Math.max(...mockRevenueData.map(d => d.revenue));

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#0F0F0F' }}>
      <SellerSidebar />
      
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-white mb-8">Seller Dashboard</h1>
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <DashboardStats
            title="Total Sales"
            value={mockStats.totalSales.toString()}
            change={12.5}
            icon={<ShoppingCart className="w-6 h-6" />}
          />
          <DashboardStats
            title="Revenue"
            value={`$${mockStats.revenue.toLocaleString()}`}
            change={8.2}
            icon={<DollarSign className="w-6 h-6" />}
          />
          <DashboardStats
            title="Items Sold"
            value={mockStats.itemsSold.toString()}
            change={-2.4}
            icon={<TrendingUp className="w-6 h-6" />}
          />
          <DashboardStats
            title="Avg Rating"
            value={mockStats.avgRating.toString()}
            change={5.1}
            icon={<Star className="w-6 h-6" />}
          />
        </div>

        {/* Revenue Chart */}
        <div className="rounded-xl p-6 mb-8" style={{ backgroundColor: '#1A1A1A' }}>
          <h2 className="text-xl font-semibold text-white mb-6">Revenue Overview</h2>
          <div className="flex items-end justify-between h-64 gap-4">
            {mockRevenueData.map((item) => (
              <div key={item.month} className="flex flex-col items-center flex-1">
                <div
                  className="w-full rounded-t-md transition-all hover:opacity-80"
                  style={{
                    height: `${(item.revenue / maxRevenue) * 100}%`,
                    backgroundColor: '#8B5CF6',
                    minHeight: '20px'
                  }}
                  title={`$${item.revenue}`}
                />
                <span className="text-gray-400 mt-2 text-sm">{item.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
          <h2 className="text-xl font-semibold text-white mb-6">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-800">
                  <th className="pb-3 font-medium">Order ID</th>
                  <th className="pb-3 font-medium">Item</th>
                  <th className="pb-3 font-medium">Buyer</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-800/50">
                    <td className="py-4 text-white">{order.id}</td>
                    <td className="py-4 text-white">{order.item}</td>
                    <td className="py-4 text-gray-400">{order.buyer}</td>
                    <td className="py-4 text-white">${order.amount}</td>
                    <td className="py-4 text-gray-400">{order.date}</td>
                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'completed'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
          <div className="flex gap-4">
            <button
              className="px-6 py-3 rounded-lg font-medium transition-all hover:opacity-90"
              style={{ backgroundColor: '#8B5CF6', color: 'white' }}
            >
              + Add Prompt
            </button>
            <button
              className="px-6 py-3 rounded-lg font-medium transition-all hover:opacity-90 border"
              style={{ borderColor: '#8B5CF6', color: '#8B5CF6' }}
            >
              + Add Skill
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
