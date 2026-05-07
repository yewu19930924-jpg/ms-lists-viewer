import { useFilteredItems } from '../../hooks/useFilteredItems';
import { useListStore } from '../../store/useListStore';
import ViewToggle from '../views/ViewToggle';
import SearchBar from '../filters/SearchBar';
import FilterChip from '../filters/FilterChip';
import TableView from '../views/TableView';
import CardView from '../views/CardView';
import EmptyState from '../common/EmptyState';
import styles from './MainContent.module.css';

export default function MainContent() {
  const { selectedList, filteredItems, totalCount, filteredCount } = useFilteredItems();
  const viewMode = useListStore((s) => s.viewMode);
  const activeFilters = useListStore((s) => s.activeFilters);
  const removeFilter = useListStore((s) => s.removeFilter);
  const clearFilters = useListStore((s) => s.clearFilters);

  if (!selectedList) {
    return (
      <main className={styles.main}>
        <div className={styles.content}>
          <EmptyState
            icon="list"
            title="No List Selected"
            description="Choose a list from the sidebar to view its data."
          />
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <h1 className={styles.listTitle}>{selectedList.name}</h1>
          <p className={styles.listDesc}>
            {selectedList.description} · {totalCount} items
            {filteredCount !== totalCount && ` · ${filteredCount} shown`}
          </p>
          <div className={styles.filterRow}>
            <SearchBar />
            {activeFilters.map((f) => (
              <FilterChip key={f.id} filter={f} onRemove={() => removeFilter(f.id)} />
            ))}
            {activeFilters.length > 0 && (
              <button
                onClick={clearFilters}
                style={{
                  fontSize: 'var(--text-xs)', color: 'var(--accent)',
                  padding: 'var(--space-1) var(--space-2)', cursor: 'pointer',
                }}
              >
                Clear all
              </button>
            )}
          </div>
        </div>
        <div className={styles.toolbarRight}>
          <ViewToggle />
        </div>
      </div>

      <div className={styles.content}>
        {filteredItems.length === 0 ? (
          <EmptyState
            icon="search"
            title="No Results"
            description="No items match your search or filters. Try adjusting your query."
          />
        ) : viewMode === 'table' ? (
          <TableView list={selectedList} items={filteredItems} />
        ) : (
          <CardView list={selectedList} items={filteredItems} />
        )}
      </div>
    </main>
  );
}
