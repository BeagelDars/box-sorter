import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { ColorTheme } from '../types';
import { COLOR_CONFIGS } from '../constants';

interface BulkAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBulk: (items: string[], color: ColorTheme) => void;
}

export const BulkAddModal: React.FC<BulkAddModalProps> = ({
  isOpen,
  onClose,
  onAddBulk,
}) => {
  const [text, setText] = useState('');
  const [splitMode, setSplitMode] = useState<'lines' | 'commas' | 'words'>('lines');
  const [selectedColor, setSelectedColor] = useState<ColorTheme>('default');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    let items: string[] = [];
    if (splitMode === 'lines') {
      items = text
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (splitMode === 'commas') {
      items = text
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else {
      items = text
        .split(/\s+/)
        .map((s) => s.trim())
        .filter(Boolean);
    }

    if (items.length > 0) {
      onAddBulk(items, selectedColor);
      setText('');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/20 backdrop-blur-sm animate-pop-in">
      <div className="bg-white border border-stone-200/90 rounded-2xl w-full max-w-lg shadow-float overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-stone-600" />
            <h3 className="font-medium text-stone-900 text-sm tracking-tight">Bulk Add Boxes</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste multiple lines, words, or phrases..."
              rows={6}
              className="w-full bg-stone-50/70 border border-stone-200 rounded-xl p-3.5 text-stone-900 text-sm outline-none resize-none focus:bg-white focus:ring-2 focus:ring-stone-300 focus:border-stone-400 placeholder:text-stone-400 font-sans"
              autoFocus
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* Split options */}
            <div className="flex items-center gap-1 bg-stone-100/80 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setSplitMode('lines')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  splitMode === 'lines' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                Split by Lines
              </button>
              <button
                type="button"
                onClick={() => setSplitMode('commas')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  splitMode === 'commas' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                By Commas
              </button>
              <button
                type="button"
                onClick={() => setSplitMode('words')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  splitMode === 'words' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                By Words
              </button>
            </div>

            {/* Color tint selector */}
            <div className="flex items-center gap-1.5">
              {(Object.keys(COLOR_CONFIGS) as ColorTheme[]).map((cKey) => (
                <button
                  key={cKey}
                  type="button"
                  onClick={() => setSelectedColor(cKey)}
                  className={`w-4 h-4 rounded-full ${COLOR_CONFIGS[cKey].dot} hover:scale-110 transition-transform ${
                    selectedColor === cKey ? 'ring-2 ring-stone-900 ring-offset-1' : ''
                  }`}
                  title={COLOR_CONFIGS[cKey].name}
                />
              ))}
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 rounded-xl hover:bg-stone-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!text.trim()}
              className="px-4 py-2 bg-stone-900 hover:bg-stone-800 disabled:opacity-40 disabled:hover:bg-stone-900 text-white text-xs font-medium rounded-xl transition-all shadow-sm"
            >
              Add Boxes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
