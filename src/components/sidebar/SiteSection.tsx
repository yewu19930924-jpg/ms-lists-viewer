import { useState, useCallback } from 'react';
import type { Site, List } from '../../types';
import ListNavItem from './ListNavItem';
import styles from './SiteSection.module.css';

interface SiteSectionProps {
  site: Site;
  lists: List[];
}

export default function SiteSection({ site, lists }: SiteSectionProps) {
  const [collapsed, setCollapsed] = useState(false);
  const toggle = useCallback(() => setCollapsed((c) => !c), []);

  return (
    <div className={styles.section}>
      <button className={styles.header} onClick={toggle} aria-expanded={!collapsed}>
        <span className={styles.dot} style={{ background: site.color }} />
        <span className={styles.name}>{site.name}</span>
        <span className={styles.count}>{lists.length}</span>
        <svg
          className={`${styles.chevron} ${collapsed ? styles.chevronCollapsed : ''}`}
          width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2.5" strokeLinecap="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {!collapsed && (
        <div className={styles.items}>
          {lists.map((list) => (
            <ListNavItem key={list.id} list={list} />
          ))}
        </div>
      )}
    </div>
  );
}
