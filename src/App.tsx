import React, { useState, useEffect } from 'react';
import { 
  ArrowDownAZ, 
  ArrowUpAZ, 
  ArrowDown01, 
  ArrowUp10, 
  Shuffle, 
  X, 
  Plus,
  Trash2,
  Clock
} from 'lucide-react';

interface Item {
  id: string;
  text: string;
  createdAt: number;
}

type SortType = 'none' | 'az' | 'za' | 'short' | 'long' | 'newest' | 'oldest';

export default function App() {
  const [items, setItems] = useState<Item[]>(() => {
    try {
      const saved = localStorage.getItem('simple_boxes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [input, setInput] = useState('');
  const [sort, setSort] = useState<SortType>('none');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  // Drag & drop state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem('simple_boxes', JSON.stringify(items));
  }, [items]);

  const handleAdd = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const newItem: Item = {
      id: Date.now().toString(36) + Math.random().toString(36).substring(2),
      text: trimmed,
      createdAt: Date.now(),
    };

    setItems((prev) => [newItem, ...prev]);
    setInput('');
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClear = () => {
    setItems([]);
    setSort('none');
  };

  const handleShuffle = () => {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setItems(arr);
    setSort('none');
  };

  const startEdit = (item: Item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  const saveEdit = (id: string) => {
    const trimmed = editText.trim();
    if (trimmed) {
      setItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, text: trimmed } : i))
      );
    }
    setEditingId(null);
  };

  // Drag reorder
  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    
    const updated = [...items];
    const item = updated.splice(draggedIndex, 1)[0];
    updated.splice(index, 0, item);
    setDraggedIndex(index);
    setItems(updated);
    setSort('none');
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  // Sorted items view
  const displayItems = [...items].sort((a, b) => {
    if (sort === 'az') return a.text.localeCompare(b.text);
    if (sort === 'za') return b.text.localeCompare(a.text);
    if (sort === 'short') return a.text.length - b.text.length || a.text.localeCompare(b.text);
    if (sort === 'long') return b.text.length - a.text.length || a.text.localeCompare(b.text);
    if (sort === 'newest') return b.createdAt - a.createdAt;
    if (sort === 'oldest') return a.createdAt - b.createdAt;
    return 0;
  });

  return (
    <div className="min-h-screen bg-[#fafaf9] text-stone-900 flex flex-col items-center py-12 px-4 font-sans selection:bg-stone-200">
      <div className="w-full max-w-2xl space-y-6">
        
        {/* Simple Header & Input */}
        <div className="space-y-3">
          <form onSubmit={handleAdd} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a word or text..."
              autoFocus
              className="w-full bg-white border border-stone-200 hover:border-stone-300 focus:border-stone-400 rounded-2xl py-3.5 pl-4 pr-12 text-sm text-stone-900 placeholder:text-stone-400 outline-none shadow-sm transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="absolute right-2 p-2 bg-stone-900 hover:bg-stone-800 disabled:opacity-20 text-white rounded-xl transition-all"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

          {/* Simple Sort Controls */}
          {items.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => setSort(sort === 'az' ? 'none' : 'az')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
                    sort === 'az'
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <ArrowDownAZ className="w-3.5 h-3.5" />
                  A-Z
                </button>

                <button
                  onClick={() => setSort(sort === 'za' ? 'none' : 'za')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
                    sort === 'za'
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <ArrowUpAZ className="w-3.5 h-3.5" />
                  Z-A
                </button>

                <button
                  onClick={() => setSort(sort === 'short' ? 'none' : 'short')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
                    sort === 'short'
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <ArrowDown01 className="w-3.5 h-3.5" />
                  Shortest
                </button>

                <button
                  onClick={() => setSort(sort === 'long' ? 'none' : 'long')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
                    sort === 'long'
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <ArrowUp10 className="w-3.5 h-3.5" />
                  Longest
                </button>

                <button
                  onClick={() => setSort(sort === 'newest' ? 'oldest' : 'newest')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
                    sort === 'newest' || sort === 'oldest'
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {sort === 'oldest' ? 'Oldest' : 'Newest'}
                </button>

                <button
                  onClick={handleShuffle}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium border border-stone-200 bg-white text-stone-600 hover:border-stone-300 transition-all flex items-center gap-1.5"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  Shuffle
                </button>
              </div>

              <button
                onClick={handleClear}
                className="px-2.5 py-1.5 text-xs text-stone-400 hover:text-rose-600 transition-colors flex items-center gap-1 ml-auto"
                title="Clear all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Boxes Grid */}
        {items.length === 0 ? (
          <div className="text-center py-20 text-stone-300 text-sm font-light select-none">
            No boxes yet. Type above to add.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2.5 items-start">
            {displayItems.map((item, idx) => (
              <div
                key={item.id}
                draggable
                onDragStart={() => handleDragStart(idx)}
                onDragOver={(e) => handleDragOver(e, idx)}
                onDragEnd={handleDragEnd}
                className={`group relative bg-white border border-stone-200/90 hover:border-stone-300 hover:shadow-sm px-4 py-2.5 rounded-2xl flex items-center gap-2.5 transition-all text-sm cursor-grab active:cursor-grabbing ${
                  draggedIndex === idx ? 'opacity-30 scale-95' : 'opacity-100'
                }`}
              >
                {editingId === item.id ? (
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={() => saveEdit(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit(item.id);
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                    autoFocus
                    className="bg-transparent text-stone-900 outline-none text-sm w-auto min-w-[60px]"
                  />
                ) : (
                  <span
                    onDoubleClick={() => startEdit(item)}
                    className="text-stone-800 break-words select-none"
                  >
                    {item.text}
                  </span>
                )}

                <button
                  onClick={() => handleDelete(item.id)}
                  className="opacity-0 group-hover:opacity-100 text-stone-300 hover:text-rose-500 transition-opacity p-0.5 rounded"
                  title="Remove"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
