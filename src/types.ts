export type ColorTheme = 'default' | 'sage' | 'lavender' | 'peach' | 'sky' | 'amber' | 'rose';

export interface BoxItem {
  id: string;
  text: string;
  createdAt: number;
  color?: ColorTheme;
  pinned?: boolean;
}

export type SortMode =
  | 'manual'
  | 'alpha-asc'
  | 'alpha-desc'
  | 'len-asc'
  | 'len-desc'
  | 'date-desc'
  | 'date-asc';

export type ViewMode = 'grid' | 'chips' | 'list';
