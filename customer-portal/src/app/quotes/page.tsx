'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, Plus, FileText, ShoppingCart } from 'lucide-react';
import { mockQuotes, mockParts } from '@/lib/mock-data';
import StatusBadge from '@/components/StatusBadge';

export default function QuotesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredQuotes = mockQuotes.filter(quote => {
    const matchesSearch =
      quote.quoteNumber.toLowerCase().includes(search.toLowerCase()) ||
      quote.partNumber.toLowerCase().includes(search.toLowerCase()) ||
      quote.partName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || quote.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleConvertToOrder = (quoteId: string) => {
    const quote = mockQuotes.find(q => q.id === quoteId);
    if (quote) {
      alert(`Converting quote ${quote.quoteNumber} to order...`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quotes</h1>
          <p className="text-slate-500 mt-1">Request and manage quotes for parts</p>
        </div>
        <Link
          href="/quotes/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-carbon-600 text-white rounded-lg hover:bg-carbon-700 transition-colors"
        >
          <Plus size={20} />
          Request Quote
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
              placeholder="Search quotes, parts..."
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
              <option value="draft">Draft</option>
              <option value="submitted">Submitted</option>
              <option value="under-review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="expired">Expired</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quotes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredQuotes.map((quote) => (
          <div
            key={quote.id}
            className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:border-carbon-300 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-slate-800">{quote.quoteNumber}</h3>
                <p className="text-sm text-slate-500">{quote.partNumber}</p>
              </div>
              <StatusBadge status={quote.status} type="quote" />
            </div>

            <p className="text-slate-700 font-medium mb-2">{quote.partName}</p>

            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Quantity</dt>
                <dd className="text-slate-800">{quote.quantity.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Requested</dt>
                <dd className="text-slate-800">{quote.requestDate}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Valid Until</dt>
                <dd className="text-slate-800">{quote.validUntil}</dd>
              </div>
              {quote.total && (
                <div className="flex justify-between pt-2 border-t border-slate-100">
                  <dt className="text-slate-800 font-medium">Total</dt>
                  <dd className="text-slate-800 font-bold">${quote.total.toLocaleString()}</dd>
                </div>
              )}
            </dl>

            {quote.notes && (
              <p className="mt-4 text-sm text-slate-500 italic">{quote.notes}</p>
            )}

            <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
              {quote.status === 'approved' && (
                <button
                  onClick={() => handleConvertToOrder(quote.id)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-carbon-600 text-white rounded-lg hover:bg-carbon-700 transition-colors text-sm"
                >
                  <ShoppingCart size={16} />
                  Convert to Order
                </button>
              )}
              <Link
                href={`/quotes/${quote.id}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredQuotes.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 px-6 py-12 text-center">
          <FileText className="mx-auto text-slate-300" size={48} />
          <p className="mt-4 text-slate-500">No quotes found matching your criteria</p>
          <Link
            href="/quotes/new"
            className="mt-4 inline-flex items-center gap-2 text-carbon-600 hover:text-carbon-700"
          >
            <Plus size={18} />
            Request a New Quote
          </Link>
        </div>
      )}
    </div>
  );
}
