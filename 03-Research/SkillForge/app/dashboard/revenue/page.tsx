'use client';

import { useState } from 'react';
import SellerSidebar from '@/components/SellerSidebar';
import { Download, DollarSign, Clock, CheckCircle, Wallet } from 'lucide-react';

const mockTransactions = [
  { id: 'TXN-001', date: '2026-03-16', description: 'Sale: AI Prompt Pack Vol. 1', amount: 29.99, status: 'completed' },
  { id: 'TXN-002', date: '2026-03-15', description: 'Sale: Copywriting Skill Bundle', amount: 49.99, status: 'completed' },
  { id: 'TXN-003', date: '2026-03-15', description: 'Payout to Bank ****1234', amount: -100.00, status: 'completed' },
  { id: 'TXN-004', date: '2026-03-14', description: 'Sale: SEO Master Prompt', amount: 19.99, status: 'completed' },
  { id: 'TXN-005', date: '2026-03-14', description: 'Sale: Social Media Templates', amount: 34.99, status: 'pending' },
  { id: 'TXN-006', date: '2026-03-13', description: 'Sale: Code Review Agent', amount: 79.99, status: 'completed' },
  { id: 'TXN-007', date: '2026-03-12', description: 'Payout to PayPal', amount: -50.00, status: 'completed' },
  { id: 'TXN-008', date: '2026-03-11', description: 'Sale: Email Marketing Skill', amount: 39.99, status: 'completed' },
  { id: 'TXN-009', date: '2026-03-10', description: 'Sale: Blog Post Generator', amount: 24.99, status: 'completed' },
  { id: 'TXN-010', date: '2026-03-09', description: 'Sale: AI Prompt Pack Vol. 1', amount: 29.99, status: 'completed' },
];

export default function RevenuePage() {
  const [exporting, setExporting] = useState(false);

  const totalEarnings = mockTransactions
    .filter(t => t.amount > 0 && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const pendingPayouts = mockTransactions
    .filter(t => t.amount > 0 && t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0);

  const handleExportCSV = () => {
    setExporting(true);
    
    // Create CSV content
    const headers = ['Date', 'Description', 'Amount', 'Status'];
    const rows = mockTransactions.map(t => [
      t.date,
      `"${t.description}"`,
      t.amount.toFixed(2),
      t.status
    ]);
    
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    
    // Download file
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `revenue-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    
    setTimeout(() => setExporting(false), 1000);
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#0F0F0F' }}>
      <SellerSidebar />
      
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Revenue</h1>
          <button
            onClick={handleExportCSV}
            disabled={exporting}
            className="px-6 py-3 rounded-lg font-medium transition-all hover:opacity-90 flex items-center gap-2"
            style={{ backgroundColor: '#8B5CF6', color: 'white' }}
          >
            <Download className="w-5 h-5" />
            {exporting ? 'Exporting...' : 'Export to CSV'}
          </button>
        </div>

        {/* Revenue Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#10B981' + '20' }}>
                <DollarSign className="w-6 h-6" style={{ color: '#10B981' }} />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">Total Earnings</p>
            <p className="text-3xl font-bold text-white">${totalEarnings.toFixed(2)}</p>
          </div>
          
          <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#F59E0B' + '20' }}>
                <Clock className="w-6 h-6" style={{ color: '#F59E0B' }} />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">Pending Payouts</p>
            <p className="text-3xl font-bold text-white">${pendingPayouts.toFixed(2)}</p>
          </div>
          
          <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#8B5CF6' + '20' }}>
                <Wallet className="w-6 h-6" style={{ color: '#8B5CF6' }} />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">Available Balance</p>
            <p className="text-3xl font-bold text-white">${(totalEarnings - 150).toFixed(2)}</p>
          </div>
        </div>

        {/* Transaction History */}
        <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
          <h2 className="text-xl font-semibold text-white mb-6">Transaction History</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-800">
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Description</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map((txn) => (
                  <tr key={txn.id} className="border-b border-gray-800/50">
                    <td className="py-4 text-gray-400">{txn.date}</td>
                    <td className="py-4 text-white">{txn.description}</td>
                    <td className={`py-4 font-semibold ${txn.amount >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {txn.amount >= 0 ? '+' : ''}${txn.amount.toFixed(2)}
                    </td>
                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${
                          txn.status === 'completed'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}
                      >
                        {txn.status === 'completed' ? (
                          <CheckCircle className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        {txn.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payout Methods */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-white mb-4">Payout Methods</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl p-4 flex items-center justify-between" style={{ backgroundColor: '#1A1A1A' }}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0F0F0F' }}>
                  <span className="text-white font-bold">💳</span>
                </div>
                <div>
                  <p className="text-white font-medium">Bank Account</p>
                  <p className="text-gray-400 text-sm">**** **** **** 1234</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                Active
              </span>
            </div>
            
            <div className="rounded-xl p-4 flex items-center justify-between" style={{ backgroundColor: '#1A1A1A' }}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0F0F0F' }}>
                  <span className="text-white font-bold">🅿️</span>
                </div>
                <div>
                  <p className="text-white font-medium">PayPal</p>
                  <p className="text-gray-400 text-sm">user@email.com</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                Active
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
