import { useListStore } from '../../store/useListStore';
import styles from './ViewToggle.module.css';

export default function ViewToggle() {
  const viewMode = useListStore((s) => s.viewMode);
  const setViewMode = useListStore((s) => s.setViewMode);

  return (
    <div className={styles.container} role="radiogroup" aria-label="View mode">
      <button
        className={`${styles.segment} ${viewMode === 'table' ? styles.active : ''}`}
        onClick={() => setViewMode('table')}
        role="radio"
        aria-checked={viewMode === 'table'}
        aria-label="Table view"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="12" y1="9" x2="12" y2="21" />
        </svg>
      </button>
      <button
        className={`${styles.segment} ${viewMode === 'card' ? styles.active : ''}`}
        onClick={() => setViewMode('card')}
        role="radio"
        aria-checked={viewMode === 'card'}
        aria-label="Card view"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      </button>
    </div>
  );
}
