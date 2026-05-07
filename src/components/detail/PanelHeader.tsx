import { useListStore } from '../../store/useListStore';
import styles from './PanelHeader.module.css';

export default function PanelHeader() {
  const closeDetailPanel = useListStore((s) => s.closeDetailPanel);

  return (
    <div className={styles.header}>
      <h2 className={styles.title}>Details</h2>
      <button className={styles.close} onClick={closeDetailPanel} aria-label="Close detail panel">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
