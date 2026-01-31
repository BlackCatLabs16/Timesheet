'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Package, RefreshCw, FileText, Truck } from 'lucide-react';
import { mockOrders, mockParts } from '@/lib/mock-data';
import StatusBadge from '@/components/StatusBadge';
import { useState } from 'react';

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [showReorderModal, setShowReorderModal] = useState(false);
  const [reorderQuantity, setReorderQuantity] = useState('');

  const order = mockOrders.find(o => o.id === params.id);
  const part = mockParts.find(p => p.partNumber === order?.partNumber);

  if (!order) {
    return (
      <div className="text-center py-12">
        <Package className="mx-auto text-slate-300" size={48} />
        <p className="mt-4 text-slate-500">Order not found</p>
        <Link href="/orders" className="mt-4 inline-block text-carbon-600 hover:text-carbon-700">
          Back to Orders
        </Link>
      </div>
    );
  }

  const handleReorder = () => {
    // In a real app, this would submit to an API
    alert(`Reorder submitted for ${reorderQuantity} units of ${order.partNumber}`);
    setShowReorderModal(false);
    setReorderQuantity('');
  };

  const orderSteps = [
    { status: 'pending', label: 'Order Placed', icon: FileText },
    { status: 'in-production', label: 'In Production', icon: Package },
    { status: 'quality-check', label: 'Quality Check', icon: Package },
    { status: 'shipped', label: 'Shipped', icon: Truck },
    { status: 'delivered', label: 'Delivered', icon: Package },
  ];

  const currentStepIndex = orderSteps.findIndex(s => s.status === order.status);

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link
        href="/orders"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={20} />
        Back to Orders
      </Link>

      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{order.orderNumber}</h1>
            <p className="text-slate-500 mt-1">Placed on {order.orderDate}</p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={order.status} type="order" />
            <button
              onClick={() => setShowReorderModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-carbon-600 text-white rounded-lg hover:bg-carbon-700 transition-colors"
            >
              <RefreshCw size={18} />
              Reorder
            </button>
          </div>
        </div>
      </div>

      {/* Order Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="font-semibold text-slate-800 mb-6">Order Progress</h2>
        <div className="flex items-center justify-between relative">
          {/* Progress line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-200">
            <div
              className="h-full bg-carbon-600 transition-all"
              style={{ width: `${(currentStepIndex / (orderSteps.length - 1)) * 100}%` }}
            />
          </div>

          {orderSteps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            return (
              <div key={step.status} className="relative flex flex-col items-center">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center z-10
                    ${isCompleted ? 'bg-carbon-600 text-white' : 'bg-slate-200 text-slate-400'}
                    ${isCurrent ? 'ring-4 ring-carbon-100' : ''}
                  `}
                >
                  <step.icon size={20} />
                </div>
                <span className={`mt-2 text-sm ${isCompleted ? 'text-slate-800 font-medium' : 'text-slate-400'}`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Part Information */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-800 mb-4">Part Information</h2>
          <dl className="space-y-4">
            <div className="flex justify-between">
              <dt className="text-slate-500">Part Number</dt>
              <dd className="font-medium text-slate-800">{order.partNumber}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Part Name</dt>
              <dd className="font-medium text-slate-800">{order.partName}</dd>
            </div>
            {part && (
              <>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Revision</dt>
                  <dd className="font-medium text-slate-800">{part.revision}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Material</dt>
                  <dd className="font-medium text-slate-800">{part.material}</dd>
                </div>
              </>
            )}
            <div className="flex justify-between">
              <dt className="text-slate-500">Quantity</dt>
              <dd className="font-medium text-slate-800">{order.quantity.toLocaleString()}</dd>
            </div>
          </dl>
        </div>

        {/* Pricing & Delivery */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-800 mb-4">Pricing & Delivery</h2>
          <dl className="space-y-4">
            <div className="flex justify-between">
              <dt className="text-slate-500">Unit Price</dt>
              <dd className="font-medium text-slate-800">${order.unitPrice.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Quantity</dt>
              <dd className="font-medium text-slate-800">{order.quantity.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-4">
              <dt className="text-slate-800 font-medium">Total</dt>
              <dd className="font-bold text-slate-800">${order.total.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between pt-4">
              <dt className="text-slate-500">Order Date</dt>
              <dd className="font-medium text-slate-800">{order.orderDate}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Estimated Delivery</dt>
              <dd className="font-medium text-slate-800">{order.estimatedDelivery}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Reorder Modal */}
      {showReorderModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Reorder Part</h2>
            <p className="text-slate-600 mb-4">
              Create a new order for <span className="font-medium">{order.partNumber}</span>
            </p>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                value={reorderQuantity}
                onChange={(e) => setReorderQuantity(e.target.value)}
                placeholder={`Previous: ${order.quantity}`}
                min="1"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowReorderModal(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleReorder}
                disabled={!reorderQuantity}
                className="flex-1 px-4 py-2 bg-carbon-600 text-white rounded-lg hover:bg-carbon-700 transition-colors disabled:opacity-50"
              >
                Submit Reorder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
