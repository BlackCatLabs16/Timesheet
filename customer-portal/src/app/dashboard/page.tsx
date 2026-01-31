'use client';

import Link from 'next/link';
import { Package, FileText, Settings, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { mockOrders, mockQuotes, mockParts } from '@/lib/mock-data';
import StatusBadge from '@/components/StatusBadge';
import { useAuth } from '@/lib/auth-context';

export default function DashboardPage() {
  const { user } = useAuth();

  const activeOrders = mockOrders.filter(o => o.status !== 'delivered').length;
  const pendingQuotes = mockQuotes.filter(q => q.status === 'under-review' || q.status === 'submitted').length;
  const activeParts = mockParts.filter(p => p.status === 'active').length;

  const recentOrders = mockOrders.slice(0, 3);
  const recentQuotes = mockQuotes.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Welcome back, {user?.name?.split(' ')[0]}</h1>
        <p className="text-slate-500 mt-1">Here's what's happening with your orders</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/orders" className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:border-carbon-300 transition-colors">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Package className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Active Orders</p>
              <p className="text-2xl font-bold text-slate-800">{activeOrders}</p>
            </div>
          </div>
        </Link>

        <Link href="/quotes" className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:border-carbon-300 transition-colors">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-50 rounded-lg">
              <FileText className="text-yellow-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Pending Quotes</p>
              <p className="text-2xl font-bold text-slate-800">{pendingQuotes}</p>
            </div>
          </div>
        </Link>

        <Link href="/parts" className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:border-carbon-300 transition-colors">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-50 rounded-lg">
              <Settings className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Parts on File</p>
              <p className="text-2xl font-bold text-slate-800">{activeParts}</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">Recent Orders</h2>
            <Link href="/orders" className="text-sm text-carbon-600 hover:text-carbon-700">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentOrders.map((order) => (
              <div key={order.id} className="px-6 py-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-800">{order.orderNumber}</p>
                    <p className="text-sm text-slate-500">{order.partName}</p>
                  </div>
                  <StatusBadge status={order.status} type="order" />
                </div>
                <div className="mt-2 flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {order.estimatedDelivery}
                  </span>
                  <span>Qty: {order.quantity}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Quotes */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">Recent Quotes</h2>
            <Link href="/quotes" className="text-sm text-carbon-600 hover:text-carbon-700">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentQuotes.map((quote) => (
              <div key={quote.id} className="px-6 py-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-800">{quote.quoteNumber}</p>
                    <p className="text-sm text-slate-500">{quote.partName}</p>
                  </div>
                  <StatusBadge status={quote.status} type="quote" />
                </div>
                <div className="mt-2 flex items-center gap-4 text-sm text-slate-500">
                  <span>Qty: {quote.quantity}</span>
                  {quote.total && <span>${quote.total.toLocaleString()}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="font-semibold text-slate-800 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/quotes/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-carbon-600 text-white rounded-lg hover:bg-carbon-700 transition-colors"
          >
            <TrendingUp size={18} />
            Request New Quote
          </Link>
          <Link
            href="/parts/upload"
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <CheckCircle size={18} />
            Upload New Part
          </Link>
        </div>
      </div>
    </div>
  );
}
