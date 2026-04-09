import { useState } from 'react';
import { Download, FileText, FileSpreadsheet, X } from 'lucide-react';
import { Button } from './Button';
import { cn } from '../../lib/utils';
import { candidateExportFields, type ExportFieldKey } from '../../lib/export';

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (fields: ExportFieldKey[], format: 'csv' | 'pdf') => void;
  title?: string;
  showMultipleWarning?: boolean;
}

export function ExportDialog({
  isOpen,
  onClose,
  onExport,
  title = 'Export Candidates',
  showMultipleWarning = false,
}: ExportDialogProps) {
  const [selectedFields, setSelectedFields] = useState<ExportFieldKey[]>(
    candidateExportFields.map((f) => f.key)
  );
  const [format, setFormat] = useState<'csv' | 'pdf'>('csv');

  if (!isOpen) return null;

  const toggleField = (key: ExportFieldKey) => {
    setSelectedFields((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const selectAll = () => {
    setSelectedFields(candidateExportFields.map((f) => f.key));
  };

  const selectNone = () => {
    setSelectedFields([]);
  };

  const handleExport = () => {
    if (selectedFields.length === 0) return;
    onExport(selectedFields, format);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="relative bg-white rounded-xl shadow-xl max-w-lg w-full mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {/* Format Selection */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Export Format
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setFormat('csv')}
                className={cn(
                  'flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-colors',
                  format === 'csv'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                )}
              >
                <FileSpreadsheet className="h-5 w-5" />
                <span className="font-medium">CSV</span>
              </button>
              <button
                onClick={() => setFormat('pdf')}
                className={cn(
                  'flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-colors',
                  format === 'pdf'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                )}
              >
                <FileText className="h-5 w-5" />
                <span className="font-medium">PDF</span>
              </button>
            </div>
          </div>

          {/* Field Selection */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Fields to Export
              </label>
              <div className="flex gap-2">
                <button
                  onClick={selectAll}
                  className="text-xs text-blue-600 hover:text-blue-700"
                >
                  Select All
                </button>
                <span className="text-gray-300">|</span>
                <button
                  onClick={selectNone}
                  className="text-xs text-blue-600 hover:text-blue-700"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {candidateExportFields.map((field) => (
                <label
                  key={field.key}
                  className={cn(
                    'flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-colors',
                    selectedFields.includes(field.key)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                >
                  <input
                    type="checkbox"
                    checked={selectedFields.includes(field.key)}
                    onChange={() => toggleField(field.key)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{field.label}</span>
                </label>
              ))}
            </div>
          </div>

          {showMultipleWarning && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> Exporting many candidates may take a moment.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-4 border-t border-gray-200 bg-gray-50">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            disabled={selectedFields.length === 0}
          >
            <Download className="h-4 w-4 mr-1.5" />
            Export {format.toUpperCase()}
          </Button>
        </div>
      </div>
    </div>
  );
}
