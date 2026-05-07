import { create } from 'zustand';
import type { Site, List, ViewMode, Filter, SortConfig } from '../types';
import { sites as mockSites, lists as mockLists } from '../data/mockData';

interface ListStoreState {
  sites: Site[];
  lists: List[];

  selectedListId: string | null;
  selectedItemId: number | null;

  viewMode: ViewMode;
  searchQuery: string;
  activeFilters: Filter[];
  sortConfig: SortConfig | null;

  isDetailPanelOpen: boolean;
  isMobileSidebarOpen: boolean;

  selectList: (id: string) => void;
  selectItem: (id: number | null) => void;
  setViewMode: (mode: ViewMode) => void;
  toggleViewMode: () => void;
  setSearchQuery: (query: string) => void;
  addFilter: (filter: Filter) => void;
  removeFilter: (id: string) => void;
  clearFilters: () => void;
  setSortConfig: (config: SortConfig | null) => void;
  toggleDetailPanel: () => void;
  closeDetailPanel: () => void;
  toggleMobileSidebar: () => void;
  closeMobileSidebar: () => void;
}

export const useListStore = create<ListStoreState>((set) => ({
  sites: mockSites,
  lists: mockLists,

  selectedListId: mockLists[0]?.id ?? null,
  selectedItemId: null,

  viewMode: 'table',
  searchQuery: '',
  activeFilters: [],
  sortConfig: null,

  isDetailPanelOpen: false,
  isMobileSidebarOpen: false,

  selectList: (id) => set({ selectedListId: id, selectedItemId: null, searchQuery: '', activeFilters: [], sortConfig: null }),
  selectItem: (id) => set({ selectedItemId: id, isDetailPanelOpen: id !== null }),
  setViewMode: (mode) => set({ viewMode: mode }),
  toggleViewMode: () => set((s) => ({ viewMode: s.viewMode === 'table' ? 'card' : 'table' })),
  setSearchQuery: (query) => set({ searchQuery: query }),
  addFilter: (filter) => set((s) => ({ activeFilters: [...s.activeFilters, filter] })),
  removeFilter: (id) => set((s) => ({ activeFilters: s.activeFilters.filter((f) => f.id !== id) })),
  clearFilters: () => set({ activeFilters: [], searchQuery: '' }),
  setSortConfig: (config) => set({ sortConfig: config }),
  toggleDetailPanel: () => set((s) => ({ isDetailPanelOpen: !s.isDetailPanelOpen })),
  closeDetailPanel: () => set({ isDetailPanelOpen: false, selectedItemId: null }),
  toggleMobileSidebar: () => set((s) => ({ isMobileSidebarOpen: !s.isMobileSidebarOpen })),
  closeMobileSidebar: () => set({ isMobileSidebarOpen: false }),
}));
