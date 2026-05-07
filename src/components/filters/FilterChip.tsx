import type { Filter } from '../../types';
import styles from './FilterChip.module.css';

interface FilterChipProps {
  filter: Filter;
  onRemove: () => void;
}

export default function FilterChip({ filter, onRemove }: FilterChipProps) {
  return (
    <span className={styles.chip}>
      <span className={styles.label}>{filter.label}</span>
      <button className={styles.remove} onClick={onRemove} aria-label={`Remove filter: ${filter.label}`}>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </span>
  );
}
