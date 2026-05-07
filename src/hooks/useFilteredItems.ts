import { useMemo } from 'react';
import { useListStore } from '../store/useListStore';
import type { List, ListItem } from '../types';

export function useFilteredItems(): {
  selectedList: List | null;
  filteredItems: ListItem[];
  totalCount: number;
  filteredCount: number;
} {
  const lists = useListStore((s) => s.lists);
  const selectedListId = useListStore((s) => s.selectedListId);
  const searchQuery = useListStore((s) => s.searchQuery);
  const activeFilters = useListStore((s) => s.activeFilters);
  const sortConfig = useListStore((s) => s.sortConfig);

  return useMemo(() => {
    const selectedList = lists.find((l) => l.id === selectedListId) ?? null;
    if (!selectedList) {
      return { selectedList: null, filteredItems: [], totalCount: 0, filteredCount: 0 };
    }

    const items = selectedList.items;
    let filtered = items;

    // Full-text search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((item) =>
        Object.values(item.fields).some((v) =>
          String(v).toLowerCase().includes(q)
        )
      );
    }

    // Field-level filters
    for (const filter of activeFilters) {
      filtered = filtered.filter((item) => {
        const val = item.fields[filter.fieldName];
        const v = String(val ?? '').toLowerCase();
        const fv = filter.value.toLowerCase();
        switch (filter.operator) {
          case 'equals':
            return v === fv;
          case 'contains':
            return v.includes(fv);
          case 'gt':
            return parseFloat(v) > parseFloat(fv);
          case 'lt':
            return parseFloat(v) < parseFloat(fv);
          default:
            return true;
        }
      });
    }

    // Sort
    if (sortConfig) {
      filtered = [...filtered].sort((a, b) => {
        const av = a.fields[sortConfig.fieldName];
        const bv = b.fields[sortConfig.fieldName];
        const sa = String(av ?? '').toLowerCase();
        const sb = String(bv ?? '').toLowerCase();

        // Numeric sort
        const na = parseFloat(sa);
        const nb = parseFloat(sb);
        if (!isNaN(na) && !isNaN(nb)) {
          return sortConfig.direction === 'asc' ? na - nb : nb - na;
        }
        // Text sort
        if (sa < sb) return sortConfig.direction === 'asc' ? -1 : 1;
        if (sa > sb) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return {
      selectedList,
      filteredItems: filtered,
      totalCount: items.length,
      filteredCount: filtered.length,
    };
  }, [lists, selectedListId, searchQuery, activeFilters, sortConfig]);
}
