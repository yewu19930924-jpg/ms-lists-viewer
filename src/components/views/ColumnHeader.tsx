import { useListStore } from '../../store/useListStore';
import type { Column, SortConfig } from '../../types';
import styles from './ColumnHeader.module.css';

interface ColumnHeaderProps {
  column: Column;
}

export default function ColumnHeader({ column }: ColumnHeaderProps) {
  const sortConfig = useListStore((s) => s.sortConfig);
  const setSortConfig = useListStore((s) => s.setSortConfig);

  if (!column.sortable) {
    return <th className={styles.th}>{column.name}</th>;
  }

  const isSorted = sortConfig?.columnId === column.id;
  const direction = isSorted ? sortConfig.direction : null;

  const handleClick = () => {
    let newConfig: SortConfig | null;
    if (!isSorted) {
      newConfig = { columnId: column.id, fieldName: column.fieldName, direction: 'asc' };
    } else if (direction === 'asc') {
      newConfig = { columnId: column.id, fieldName: column.fieldName, direction: 'desc' };
    } else {
      newConfig = null;
    }
    setSortConfig(newConfig);
  };

  return (
    <th className={styles.th} onClick={handleClick} aria-sort={direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none'}>
      <span className={styles.label}>{column.name}</span>
      <span className={`${styles.arrow} ${direction ? styles.visible : ''}`}>
        <svg
          width="10" height="10" viewBox="0 0 10 10"
          style={{ transform: direction === 'desc' ? 'rotate(180deg)' : 'none' }}
        >
          <path d="M5 2L9 7H1z" fill="currentColor" />
        </svg>
      </span>
    </th>
  );
}
