'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, ArrowUpDown, Package } from 'lucide-react';
import { mockOrders } from '@/lib/mock-data';
import StatusBadge from '@/components/StatusBadge';

type SortField = 'orderNumber' | 'orderDate' | 'status' | 'total';
type SortDirection = 'asc' | 'desc';

export default function OrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<SortField>('orderDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const filteredOrders = mockOrders
    .filter(order => {
      const matchesSearch =
        order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
        order.partNumber.toLowerCase().includes(search.toLowerCase()) ||
        order.partName.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortField === 'orderNumber') {
        comparison = a.orderNumber.localeCompare(b.orderNumber);
      } else if (sortField === 'orderDate') {
        comparison = new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime();
      } else if (sortField === 'status') {
        comparison = a.status.localeCompare(b.status);
      } else if (sortField === 'total') {
        comparison = a.total - b.total;
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Orders</h1>
        <p className="text-slate-500 mt-1">Track and manage your orders</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search orders, parts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in-production">In Production</option>
              <option value="quality-check">Quality Check</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('orderNumber')}
                    className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900"
                  >
                    Order #
                    <ArrowUpDown size={14} />
                  </button>
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-slate-600">Part</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-slate-600">Qty</th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('status')}
                    className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900"
                  >
                    Status
                    <ArrowUpDown size={14} />
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('orderDate')}
                    className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900"
                  >
                    Order Date
                    <ArrowUpDown size={14} />
                  </button>
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-slate-600">Est. Delivery</th>
                <th className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleSort('total')}
                    className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900 ml-auto"
                  >
                    Total
                    <ArrowUpDown size={14} />
                  </button>
                </th>
                <th className="px-6 py-4 text-right text-sm font-medium text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-medium text-slate-800">{order.orderNumber}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-slate-800">{order.partNumber}</p>
                      <p className="text-sm text-slate-500">{order.partName}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{order.quantity.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={order.status} type="order" />
                  </td>
                  <td className="px-6 py-4 text-slate-600">{order.orderDate}</td>
                  <td className="px-6 py-4 text-slate-600">{order.estimatedDelivery}</td>
                  <td className="px-6 py-4 text-right font-medium text-slate-800">
                    ${order.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/orders/${order.id}`}
                      className="text-carbon-600 hover:text-carbon-700 text-sm font-medium"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="px-6 py-12 text-center">
            <Package className="mx-auto text-slate-300" size={48} />
            <p className="mt-4 text-slate-500">No orders found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
