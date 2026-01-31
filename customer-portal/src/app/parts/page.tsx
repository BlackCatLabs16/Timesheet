'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, Upload, Settings, FileText, RefreshCw, ShoppingCart } from 'lucide-react';
import { mockParts } from '@/lib/mock-data';
import StatusBadge from '@/components/StatusBadge';

export default function PartsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filteredParts = mockParts.filter(part => {
    const matchesSearch =
      part.partNumber.toLowerCase().includes(search.toLowerCase()) ||
      part.name.toLowerCase().includes(search.toLowerCase()) ||
      part.material.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || part.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleRequestQuote = (partId: string) => {
    const part = mockParts.find(p => p.id === partId);
    if (part) {
      window.location.href = `/quotes/new?part=${part.id}`;
    }
  };

  const handleReorder = (partId: string) => {
    const part = mockParts.find(p => p.id === partId);
    if (part) {
      alert(`Initiating reorder for ${part.partNumber}...`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Parts Library</h1>
          <p className="text-slate-500 mt-1">View and manage your parts on file</p>
        </div>
        <Link
          href="/parts/upload"
          className="inline-flex items-center gap-2 px-4 py-2 bg-carbon-600 text-white rounded-lg hover:bg-carbon-700 transition-colors"
        >
          <Upload size={20} />
          Upload Part
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search parts, materials..."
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
              <option value="active">Active</option>
              <option value="pending-review">Pending Review</option>
              <option value="obsolete">Obsolete</option>
            </select>
          </div>

          {/* View Toggle */}
          <div className="flex border border-slate-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 text-sm ${viewMode === 'grid' ? 'bg-carbon-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-2 text-sm ${viewMode === 'table' ? 'bg-carbon-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
            >
              Table
            </button>
          </div>
        </div>
      </div>

      {/* Parts Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredParts.map((part) => (
            <div
              key={part.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:border-carbon-300 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <Settings className="text-slate-600" size={24} />
                </div>
                <StatusBadge status={part.status} type="part" />
              </div>

              <h3 className="font-semibold text-slate-800">{part.partNumber}</h3>
              <p className="text-sm text-slate-500 mt-1">{part.name}</p>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Revision</span>
                  <span className="font-medium text-carbon-600">{part.revision}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Material</span>
                  <span className="text-slate-800">{part.material}</span>
                </div>
                {part.fileName && (
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">File</span>
                    <span className="flex items-center gap-1 text-slate-800">
                      <FileText size={14} />
                      {part.fileType}
                    </span>
                  </div>
                )}
                {part.lastOrdered && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">Last Ordered</span>
                    <span className="text-slate-800">{part.lastOrdered}</span>
                  </div>
                )}
              </div>

              {part.status === 'active' && (
                <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                  <button
                    onClick={() => handleRequestQuote(part.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm"
                  >
                    <FileText size={14} />
                    Quote
                  </button>
                  {part.lastOrdered && (
                    <button
                      onClick={() => handleReorder(part.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-carbon-600 text-white rounded-lg hover:bg-carbon-700 transition-colors text-sm"
                    >
                      <RefreshCw size={14} />
                      Reorder
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Parts Table View */}
      {viewMode === 'table' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-slate-600">Part Number</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-slate-600">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-slate-600">Revision</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-slate-600">Material</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-slate-600">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-slate-600">Last Ordered</th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredParts.map((part) => (
                  <tr key={part.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">{part.partNumber}</td>
                    <td className="px-6 py-4 text-slate-600">{part.name}</td>
                    <td className="px-6 py-4">
                      <span className="text-carbon-600 font-medium">{part.revision}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{part.material}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={part.status} type="part" />
                    </td>
                    <td className="px-6 py-4 text-slate-600">{part.lastOrdered || '-'}</td>
                    <td className="px-6 py-4 text-right">
                      {part.status === 'active' && (
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => handleRequestQuote(part.id)}
                            className="text-carbon-600 hover:text-carbon-700 text-sm font-medium"
                          >
                            Quote
                          </button>
                          {part.lastOrdered && (
                            <button
                              onClick={() => handleReorder(part.id)}
                              className="text-carbon-600 hover:text-carbon-700 text-sm font-medium"
                            >
                              Reorder
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filteredParts.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 px-6 py-12 text-center">
          <Settings className="mx-auto text-slate-300" size={48} />
          <p className="mt-4 text-slate-500">No parts found matching your criteria</p>
          <Link
            href="/parts/upload"
            className="mt-4 inline-flex items-center gap-2 text-carbon-600 hover:text-carbon-700"
          >
            <Upload size={18} />
            Upload a New Part
          </Link>
        </div>
      )}
    </div>
  );
}
