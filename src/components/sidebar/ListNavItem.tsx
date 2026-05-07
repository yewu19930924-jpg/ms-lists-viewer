import { useListStore } from '../../store/useListStore';
import type { List } from '../../types';
import styles from './ListNavItem.module.css';

const ICONS: Record<string, string> = {
  bug: '🐛',
  checklist: '✅',
  people: '👥',
  box: '📦',
  calendar: '📅',
};

interface ListNavItemProps {
  list: List;
}

export default function ListNavItem({ list }: ListNavItemProps) {
  const selectedListId = useListStore((s) => s.selectedListId);
  const selectList = useListStore((s) => s.selectList);
  const isActive = selectedListId === list.id;

  return (
    <button
      className={`${styles.item} ${isActive ? styles.active : ''}`}
      onClick={() => selectList(list.id)}
      aria-selected={isActive}
      title={list.description}
    >
      <span className={styles.icon}>{ICONS[list.icon] ?? '📋'}</span>
      <span className={styles.name}>{list.name}</span>
      <span className={styles.badge}>{list.items.length}</span>
    </button>
  );
}
