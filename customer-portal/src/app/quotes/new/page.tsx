'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Upload, Plus, X } from 'lucide-react';
import { mockParts } from '@/lib/mock-data';

export default function NewQuotePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedPart, setSelectedPart] = useState('');
  const [isNewPart, setIsNewPart] = useState(false);
  const [formData, setFormData] = useState({
    partNumber: '',
    partName: '',
    quantity: '',
    material: '',
    notes: '',
    targetPrice: '',
  });
  const [files, setFiles] = useState<File[]>([]);

  const activeParts = mockParts.filter(p => p.status === 'active');

  const handlePartSelect = (partId: string) => {
    if (partId === 'new') {
      setIsNewPart(true);
      setSelectedPart('');
      setFormData(prev => ({ ...prev, partNumber: '', partName: '', material: '' }));
    } else {
      setIsNewPart(false);
      setSelectedPart(partId);
      const part = activeParts.find(p => p.id === partId);
      if (part) {
        setFormData(prev => ({
          ...prev,
          partNumber: part.partNumber,
          partName: part.name,
          material: part.material,
        }));
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    alert('Quote request submitted successfully!');
    router.push('/quotes');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Back Button */}
      <Link
        href="/quotes"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={20} />
        Back to Quotes
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Request a Quote</h1>
        <p className="text-slate-500 mt-1">Get pricing for existing or new parts</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
        {/* Part Selection */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Select Part
          </label>
          <select
            value={isNewPart ? 'new' : selectedPart}
            onChange={(e) => handlePartSelect(e.target.value)}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
          >
            <option value="">Choose an existing part...</option>
            {activeParts.map(part => (
              <option key={part.id} value={part.id}>
                {part.partNumber} - {part.name}
              </option>
            ))}
            <option value="new">+ New Part (not on file)</option>
          </select>
        </div>

        {/* New Part Fields */}
        {isNewPart && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Part Number
                </label>
                <input
                  type="text"
                  value={formData.partNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, partNumber: e.target.value }))}
                  placeholder="e.g., BRKT-001"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                  required={isNewPart}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Part Name
                </label>
                <input
                  type="text"
                  value={formData.partName}
                  onChange={(e) => setFormData(prev => ({ ...prev, partName: e.target.value }))}
                  placeholder="e.g., Mounting Bracket"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                  required={isNewPart}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Material
              </label>
              <input
                type="text"
                value={formData.material}
                onChange={(e) => setFormData(prev => ({ ...prev, material: e.target.value }))}
                placeholder="e.g., Aluminum 6061-T6, Steel 1018"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Upload Drawings/Models
              </label>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-carbon-400 transition-colors">
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                  accept=".step,.stp,.pdf,.dxf,.dwg,.iges,.igs"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="mx-auto text-slate-400" size={32} />
                  <p className="mt-2 text-sm text-slate-600">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    STEP, PDF, DXF, DWG, IGES
                  </p>
                </label>
              </div>

              {files.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {files.map((file, index) => (
                    <li key={index} className="flex items-center justify-between bg-slate-50 rounded-lg px-4 py-2">
                      <span className="text-sm text-slate-700">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <X size={18} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}

        {/* Quantity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Quantity <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
              placeholder="e.g., 500"
              min="1"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Target Price (optional)
            </label>
            <input
              type="text"
              value={formData.targetPrice}
              onChange={(e) => setFormData(prev => ({ ...prev, targetPrice: e.target.value }))}
              placeholder="e.g., $10.00 per unit"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Additional Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
            rows={4}
            placeholder="Any special requirements, finish specifications, tolerances, etc."
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
          />
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-4">
          <Link
            href="/quotes"
            className="flex-1 px-4 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-center"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting || (!selectedPart && !isNewPart) || !formData.quantity}
            className="flex-1 px-4 py-3 bg-carbon-600 text-white rounded-lg hover:bg-carbon-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
          </button>
        </div>
      </form>
    </div>
  );
}
