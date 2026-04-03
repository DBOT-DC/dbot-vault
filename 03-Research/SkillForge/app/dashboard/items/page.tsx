'use client';

import { useState } from 'react';
import SellerSidebar from '@/components/SellerSidebar';
import { Edit2, Trash2, Eye, EyeOff, Star, DollarSign, ShoppingCart } from 'lucide-react';

const mockItems = [
  { id: 1, name: 'AI Prompt Pack Vol. 1', type: 'prompt', price: 29.99, sales: 45, rating: 4.9, visible: true },
  { id: 2, name: 'Copywriting Skill Bundle', type: 'skill', price: 49.99, sales: 32, rating: 4.7, visible: true },
  { id: 3, name: 'Code Review Agent', type: 'skill', price: 79.99, sales: 28, rating: 4.8, visible: true },
  { id: 4, name: 'SEO Master Prompt', type: 'prompt', price: 19.99, sales: 21, rating: 4.6, visible: false },
  { id: 5, name: 'Social Media Templates', type: 'prompt', price: 34.99, sales: 18, rating: 4.5, visible: true },
  { id: 6, name: 'Email Marketing Skill', type: 'skill', price: 39.99, sales: 15, rating: 4.4, visible: true },
  { id: 7, name: 'Blog Post Generator', type: 'prompt', price: 24.99, sales: 12, rating: 4.3, visible: true },
  { id: 8, name: 'Data Analysis Agent', type: 'skill', price: 89.99, sales: 8, rating: 4.9, visible: false },
];

export default function ItemsPage() {
  const [items, setItems] = useState(mockItems);

  const toggleVisibility = (id: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, visible: !item.visible } : item
    ));
  };

  const deleteItem = (id: number) => {
    if (confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#0F0F0F' }}>
      <SellerSidebar />
      
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Manage Items</h1>
          <div className="flex gap-4">
            <button
              className="px-6 py-3 rounded-lg font-medium transition-all hover:opacity-90"
              style={{ backgroundColor: '#8B5CF6', color: 'white' }}
            >
              + Add New Item
            </button>
          </div>
        </div>

        {/* Items Table */}
        <div className="rounded-xl overflow-hidden" style={{ backgroundColor: '#1A1A1A' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-800" style={{ backgroundColor: '#0F0F0F' }}>
                  <th className="p-4 font-medium">Item</th>
                  <th className="p-4 font-medium">Type</th>
                  <th className="p-4 font-medium">Price</th>
                  <th className="p-4 font-medium">Sales</th>
                  <th className="p-4 font-medium">Rating</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-800/50 hover:bg-white/5">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#8B5CF6' + '20' }}>
                          {item.type === 'prompt' ? (
                            <DollarSign className="w-5 h-5" style={{ color: '#8B5CF6' }} />
                          ) : (
                            <Star className="w-5 h-5" style={{ color: '#8B5CF6' }} />
                          )}
                        </div>
                        <span className="text-white font-medium">{item.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-medium capitalize"
                        style={{
                          backgroundColor: item.type === 'prompt' ? '#8B5CF6' + '20' : '#10B981' + '20',
                          color: item.type === 'prompt' ? '#8B5CF6' : '#10B981'
                        }}
                      >
                        {item.type}
                      </span>
                    </td>
                    <td className="p-4 text-white">${item.price}</td>
                    <td className="p-4 text-white flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4 text-gray-400" />
                      {item.sales}
                    </td>
                    <td className="p-4 text-white flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      {item.rating}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => toggleVisibility(item.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                          item.visible
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-gray-500/20 text-gray-400'
                        }`}
                      >
                        {item.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {item.visible ? 'Visible' : 'Hidden'}
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                          style={{ color: '#8B5CF6' }}
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteItem(item.id)}
                          className="p-2 rounded-lg hover:bg-white/10 transition-colors text-red-400"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
            <p className="text-gray-400 text-sm mb-1">Total Items</p>
            <p className="text-2xl font-bold text-white">{items.length}</p>
          </div>
          <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
            <p className="text-gray-400 text-sm mb-1">Total Sales</p>
            <p className="text-2xl font-bold text-white">{items.reduce((sum, item) => sum + item.sales, 0)}</p>
          </div>
          <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
            <p className="text-gray-400 text-sm mb-1">Avg Rating</p>
            <p className="text-2xl font-bold text-white">4.7</p>
          </div>
          <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
            <p className="text-gray-400 text-sm mb-1">Visible Items</p>
            <p className="text-2xl font-bold text-white">{items.filter(i => i.visible).length}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
