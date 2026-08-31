import React, { useState, useRef, useEffect } from 'react';
import { BoxItem, ColorTheme, ViewMode } from '../types';
import { COLOR_CONFIGS } from '../constants';
import { 
  GripVertical, 
  Trash2, 
  Copy, 
  Check, 
  Pin, 
  Pencil, 
  CopyPlus,
  Palette
} from 'lucide-react';

interface BoxCardProps {
  item: BoxItem;
  index: number;
  viewMode: ViewMode;
  onUpdate: (id: string, newText: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onSetColor: (id: string, color: ColorTheme) => void;
  onTogglePin: (id: string) => void;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragEnter: (e: React.DragEvent, index: number) => void;
  onDragEnd: (e: React.DragEvent) => void;
  onShowToast: (msg: string) => void;
  isDragging?: boolean;
}

export const BoxCard: React.FC<BoxCardProps> = ({
  item,
  index,
  viewMode,
  onUpdate,
  onDelete,
  onDuplicate,
  onSetColor,
  onTogglePin,
  onDragStart,
  onDragEnter,
  onDragEnd,
  onShowToast,
  isDragging
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.text);
  const [copied, setCopied] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const editInputRef = useRef<HTMLTextAreaElement>(null);
  const colorMenuRef = useRef<HTMLDivElement>(null);

  const colorConfig = COLOR_CONFIGS[item.color || 'default'];

  useEffect(() => {
    setEditText(item.text);
  }, [item.text]);

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  // Click outside color picker to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (colorMenuRef.current && !colorMenuRef.current.contains(e.target as Node)) {
        setShowColorPicker(false);
      }
    };
    if (showColorPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showColorPicker]);

  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== item.text) {
      onUpdate(item.id, trimmed);
    } else {
      setEditText(item.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(item.text);
      setIsEditing(false);
    }
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(item.text);
    setCopied(true);
    onShowToast('Copied to clipboard');
    setTimeout(() => setCopied(false), 1800);
  };

  const wordCount = item.text.trim().split(/\s+/).filter(Boolean).length;
  const charCount = item.text.length;

  // CHIP / PILL VIEW
  if (viewMode === 'chips') {
    return (
      <div
        draggable
        onDragStart={(e) => onDragStart(e, index)}
        onDragEnter={(e) => onDragEnter(e, index)}
        onDragEnd={onDragEnd}
        onDragOver={(e) => e.preventDefault()}
        className={`group relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium transition-all duration-200 cursor-grab active:cursor-grabbing ${
          colorConfig.bg
        } ${colorConfig.border} ${colorConfig.hover} shadow-subtle ${
          isDragging ? 'opacity-30 scale-95 ring-2 ring-stone-400' : 'opacity-100 hover:shadow-lift'
        } ${item.pinned ? 'ring-1 ring-stone-900/10' : ''}`}
      >
        <span className={`w-2 h-2 rounded-full ${colorConfig.dot}`} />
        
        {isEditing ? (
          <textarea
            ref={editInputRef}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            rows={1}
            className="bg-transparent text-stone-900 resize-none outline-none font-medium text-sm py-0 min-w-[120px]"
          />
        ) : (
          <span
            onDoubleClick={() => setIsEditing(true)}
            className="text-stone-800 select-none max-w-[280px] truncate"
            title={item.text}
          >
            {item.text}
          </span>
        )}

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-1">
          <button
            onClick={handleCopy}
            title="Copy text"
            className="p-1 text-stone-400 hover:text-stone-700 rounded transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setIsEditing(true)}
            title="Edit"
            className="p-1 text-stone-400 hover:text-stone-700 rounded transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(item.id)}
            title="Delete"
            className="p-1 text-stone-400 hover:text-rose-600 rounded transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  // LIST / ROW VIEW
  if (viewMode === 'list') {
    return (
      <div
        draggable
        onDragStart={(e) => onDragStart(e, index)}
        onDragEnter={(e) => onDragEnter(e, index)}
        onDragEnd={onDragEnd}
        onDragOver={(e) => e.preventDefault()}
        className={`group relative flex items-center justify-between p-3.5 sm:p-4 rounded-xl border transition-all duration-200 cursor-default ${
          colorConfig.bg
        } ${colorConfig.border} ${colorConfig.hover} shadow-subtle ${
          isDragging ? 'opacity-30 scale-[0.99] ring-2 ring-stone-400' : 'opacity-100 hover:shadow-lift'
        } ${item.pinned ? 'border-l-4 border-l-stone-800' : ''}`}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0 mr-4">
          <button
            className="cursor-grab active:cursor-grabbing text-stone-300 hover:text-stone-600 transition-colors p-1"
            title="Drag to reorder"
          >
            <GripVertical className="w-4 h-4" />
          </button>

          <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${colorConfig.dot}`} />

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <textarea
                ref={editInputRef}
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={handleSave}
                onKeyDown={handleKeyDown}
                rows={1}
                className="w-full bg-white/80 border border-stone-300 rounded-lg p-1.5 text-stone-900 text-sm outline-none resize-none focus:ring-2 focus:ring-stone-400"
              />
            ) : (
              <p
                onDoubleClick={() => setIsEditing(true)}
                className="text-stone-800 text-sm leading-relaxed break-words cursor-text font-normal"
              >
                {item.text}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          <span className="text-[11px] font-mono text-stone-400 hidden md:inline-block mr-2 select-none">
            {charCount}c · {wordCount}w
          </span>

          <div className="relative" ref={colorMenuRef}>
            <button
              onClick={() => setShowColorPicker(!showColorPicker)}
              title="Change color"
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100/60 transition-colors"
            >
              <Palette className="w-3.5 h-3.5" />
            </button>
            {showColorPicker && (
              <div className="absolute right-0 top-8 z-30 bg-white border border-stone-200 rounded-xl p-2 shadow-float flex gap-1.5 animate-pop-in">
                {(Object.keys(COLOR_CONFIGS) as ColorTheme[]).map((cKey) => (
                  <button
                    key={cKey}
                    onClick={() => {
                      onSetColor(item.id, cKey);
                      setShowColorPicker(false);
                    }}
                    className={`w-5 h-5 rounded-full ${COLOR_CONFIGS[cKey].dot} hover:scale-110 transition-transform ${
                      item.color === cKey ? 'ring-2 ring-stone-800 ring-offset-1' : ''
                    }`}
                    title={COLOR_CONFIGS[cKey].name}
                  />
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => onTogglePin(item.id)}
            title={item.pinned ? 'Unpin' : 'Pin to top'}
            className={`p-1.5 rounded-lg transition-colors ${
              item.pinned ? 'text-stone-900 bg-stone-100' : 'text-stone-400 hover:text-stone-700 hover:bg-stone-100/60'
            }`}
          >
            <Pin className={`w-3.5 h-3.5 ${item.pinned ? 'fill-stone-900' : ''}`} />
          </button>

          <button
            onClick={handleCopy}
            title="Copy text"
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100/60 rounded-lg transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => onDuplicate(item.id)}
            title="Duplicate"
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100/60 rounded-lg transition-colors hidden sm:inline-flex"
          >
            <CopyPlus className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setIsEditing(!isEditing)}
            title="Edit text"
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100/60 rounded-lg transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => onDelete(item.id)}
            title="Delete box"
            className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  // DEFAULT GRID / CARD VIEW
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragEnter={(e) => onDragEnter(e, index)}
      onDragEnd={onDragEnd}
      onDragOver={(e) => e.preventDefault()}
      className={`group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl border transition-all duration-200 ${
        colorConfig.bg
      } ${colorConfig.border} ${colorConfig.hover} shadow-subtle ${
        isDragging ? 'opacity-30 scale-95 ring-2 ring-stone-400' : 'opacity-100 hover:shadow-lift'
      } ${item.pinned ? 'ring-1 ring-stone-900/20' : ''}`}
    >
      {/* Top action row */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <button
            className="cursor-grab active:cursor-grabbing text-stone-300 hover:text-stone-600 transition-colors opacity-0 group-hover:opacity-100"
            title="Drag to reorder"
          >
            <GripVertical className="w-3.5 h-3.5" />
          </button>
          <span className={`w-2 h-2 rounded-full ${colorConfig.dot}`} />
          {item.pinned && (
            <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded">
              Pinned
            </span>
          )}
        </div>

        {/* Hover action buttons */}
        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
          <div className="relative" ref={colorMenuRef}>
            <button
              onClick={() => setShowColorPicker(!showColorPicker)}
              title="Tint box"
              className="p-1 text-stone-400 hover:text-stone-700 hover:bg-stone-100/70 rounded-md transition-colors"
            >
              <Palette className="w-3.5 h-3.5" />
            </button>

            {showColorPicker && (
              <div className="absolute right-0 top-6 z-30 bg-white border border-stone-200 rounded-xl p-2 shadow-float flex gap-1.5 animate-pop-in">
                {(Object.keys(COLOR_CONFIGS) as ColorTheme[]).map((cKey) => (
                  <button
                    key={cKey}
                    onClick={() => {
                      onSetColor(item.id, cKey);
                      setShowColorPicker(false);
                    }}
                    className={`w-4 h-4 rounded-full ${COLOR_CONFIGS[cKey].dot} hover:scale-125 transition-transform ${
                      item.color === cKey ? 'ring-2 ring-stone-800 ring-offset-1' : ''
                    }`}
                    title={COLOR_CONFIGS[cKey].name}
                  />
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => onTogglePin(item.id)}
            title={item.pinned ? 'Unpin' : 'Pin'}
            className={`p-1 rounded-md transition-colors ${
              item.pinned ? 'text-stone-900 bg-stone-100' : 'text-stone-400 hover:text-stone-700 hover:bg-stone-100/70'
            }`}
          >
            <Pin className={`w-3.5 h-3.5 ${item.pinned ? 'fill-stone-900' : ''}`} />
          </button>

          <button
            onClick={handleCopy}
            title="Copy text"
            className="p-1 text-stone-400 hover:text-stone-700 hover:bg-stone-100/70 rounded-md transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => onDelete(item.id)}
            title="Delete box"
            className="p-1 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="my-1 min-h-[40px] flex items-start">
        {isEditing ? (
          <textarea
            ref={editInputRef}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            rows={3}
            className="w-full bg-white/90 border border-stone-300 rounded-xl p-2 text-stone-900 text-sm outline-none resize-none focus:ring-2 focus:ring-stone-400 leading-relaxed font-normal"
          />
        ) : (
          <div
            onDoubleClick={() => setIsEditing(true)}
            className="w-full text-stone-800 text-[15px] font-normal leading-relaxed break-words select-text cursor-text"
          >
            {item.text}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-2.5 border-t border-stone-100 flex items-center justify-between text-[11px] font-mono text-stone-400 select-none">
        <span>{charCount} chars · {wordCount} words</span>
        <button
          onClick={() => setIsEditing(true)}
          className="text-stone-400 hover:text-stone-700 flex items-center gap-1 transition-colors"
        >
          <Pencil className="w-3 h-3" />
          <span>Edit</span>
        </button>
      </div>
    </div>
  );
};
