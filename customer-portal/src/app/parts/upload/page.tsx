'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Upload, X, FileText, Check, AlertCircle } from 'lucide-react';

interface FileWithPreview {
  file: File;
  id: string;
  status: 'pending' | 'uploading' | 'success' | 'error';
  progress: number;
}

export default function UploadPartPage() {
  const router = useRouter();
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [formData, setFormData] = useState({
    partNumber: '',
    partName: '',
    revision: '',
    material: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addFiles(Array.from(e.target.files));
    }
  };

  const addFiles = (newFiles: File[]) => {
    const validExtensions = ['.step', '.stp', '.pdf', '.dxf', '.dwg', '.iges', '.igs', '.stl', '.3dm'];
    const validFiles = newFiles.filter(file => {
      const ext = '.' + file.name.split('.').pop()?.toLowerCase();
      return validExtensions.includes(ext);
    });

    const filesWithPreview: FileWithPreview[] = validFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      progress: 0,
    }));

    setFiles(prev => [...prev, ...filesWithPreview]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (['step', 'stp', 'iges', 'igs', 'stl', '3dm'].includes(ext || '')) {
      return '3D';
    }
    if (['dxf', 'dwg'].includes(ext || '')) {
      return '2D';
    }
    return 'PDF';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (files.length === 0) {
      alert('Please upload at least one file');
      return;
    }

    setIsSubmitting(true);

    // Simulate file upload
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setFiles(prev => prev.map(f =>
        f.id === file.id ? { ...f, status: 'uploading', progress: 0 } : f
      ));

      // Simulate progress
      for (let progress = 0; progress <= 100; progress += 20) {
        await new Promise(resolve => setTimeout(resolve, 100));
        setFiles(prev => prev.map(f =>
          f.id === file.id ? { ...f, progress } : f
        ));
      }

      setFiles(prev => prev.map(f =>
        f.id === file.id ? { ...f, status: 'success', progress: 100 } : f
      ));
    }

    await new Promise(resolve => setTimeout(resolve, 500));
    alert('Part uploaded successfully! It will be reviewed by our team.');
    router.push('/parts');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Back Button */}
      <Link
        href="/parts"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={20} />
        Back to Parts
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Upload New Part</h1>
        <p className="text-slate-500 mt-1">Add a new part to your library for quoting and ordering</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* File Upload */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-800 mb-4">Drawing / Model Files</h2>

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              border-2 border-dashed rounded-lg p-8 text-center transition-colors
              ${isDragging ? 'border-carbon-500 bg-carbon-50' : 'border-slate-300 hover:border-carbon-400'}
            `}
          >
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
              id="file-upload"
              accept=".step,.stp,.pdf,.dxf,.dwg,.iges,.igs,.stl,.3dm"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload className={`mx-auto ${isDragging ? 'text-carbon-500' : 'text-slate-400'}`} size={40} />
              <p className="mt-4 text-sm text-slate-600">
                <span className="font-medium text-carbon-600">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-slate-400 mt-2">
                STEP, PDF, DXF, DWG, IGES, STL, 3DM (max 50MB per file)
              </p>
            </label>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <ul className="mt-4 space-y-2">
              {files.map((fileItem) => (
                <li
                  key={fileItem.id}
                  className="flex items-center justify-between bg-slate-50 rounded-lg px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center text-xs font-bold text-slate-600">
                      {getFileIcon(fileItem.file.name)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">{fileItem.file.name}</p>
                      <p className="text-xs text-slate-400">{formatFileSize(fileItem.file.size)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {fileItem.status === 'uploading' && (
                      <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-carbon-600 transition-all"
                          style={{ width: `${fileItem.progress}%` }}
                        />
                      </div>
                    )}
                    {fileItem.status === 'success' && (
                      <Check className="text-green-500" size={20} />
                    )}
                    {fileItem.status === 'error' && (
                      <AlertCircle className="text-red-500" size={20} />
                    )}
                    {fileItem.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => removeFile(fileItem.id)}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <X size={20} />
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Part Details */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-800 mb-4">Part Details</h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Part Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.partNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, partNumber: e.target.value }))}
                  placeholder="e.g., BRKT-001-A"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Revision
                </label>
                <input
                  type="text"
                  value={formData.revision}
                  onChange={(e) => setFormData(prev => ({ ...prev, revision: e.target.value }))}
                  placeholder="e.g., Rev A"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Part Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.partName}
                onChange={(e) => setFormData(prev => ({ ...prev, partName: e.target.value }))}
                placeholder="e.g., Mounting Bracket Assembly"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
                required
              />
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

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                placeholder="Brief description of the part and its purpose..."
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-carbon-500 focus:border-carbon-500"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <Link
            href="/parts"
            className="flex-1 px-4 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-center"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting || files.length === 0 || !formData.partNumber || !formData.partName}
            className="flex-1 px-4 py-3 bg-carbon-600 text-white rounded-lg hover:bg-carbon-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Uploading...' : 'Upload Part'}
          </button>
        </div>
      </form>
    </div>
  );
}
