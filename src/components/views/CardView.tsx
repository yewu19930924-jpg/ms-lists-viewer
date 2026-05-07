import { useListStore } from '../../store/useListStore';
import type { List, ListItem } from '../../types';
import Badge from '../common/Badge';
import styles from './CardView.module.css';

interface CardViewProps {
  list: List;
  items: ListItem[];
}

function getTitleField(item: ListItem): string {
  const val = item.fields['title'] ?? item.fields['name'] ?? item.fields['session'] ?? item.fields['company'] ?? '';
  return String(val);
}

function getSubtitleField(item: ListItem): string | null {
  const val = item.fields['description'] ?? item.fields['role'] ?? item.fields['contactName'] ?? '';
  if (!val || String(val).length > 80) return null;
  return String(val);
}

function getStatusField(item: ListItem): string | null {
  const val = item.fields['status'];
  return val ? String(val) : null;
}

function getPriorityField(item: ListItem): string | null {
  const val = item.fields['priority'];
  return val ? String(val) : null;
}

function getDueDate(item: ListItem): string | null {
  const val = item.fields['dueDate'] ?? item.fields['date'];
  return val ? String(val) : null;
}

function getAssigned(item: ListItem): string | null {
  const val = item.fields['assignedTo'] ?? item.fields['owner'] ?? item.fields['speaker'] ?? item.fields['assignedTo'] ?? '';
  return val ? String(val) : null;
}

function getPersonInitials(name: string): string {
  const parts = name.split(' ');
  return parts.map((p) => p[0]).join('').slice(0, 2).toUpperCase();
}

function getPersonColor(name: string): string {
  const colors = ['#0071E3', '#FF9500', '#34C759', '#FF3B30', '#AF52DE', '#5AC8FA', '#FFD60A'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

export default function CardView({ items }: CardViewProps) {
  const selectItem = useListStore((s) => s.selectItem);

  return (
    <div className={styles.grid}>
      {items.map((item) => {
        const title = getTitleField(item);
        const subtitle = getSubtitleField(item);
        const status = getStatusField(item);
        const priority = getPriorityField(item);
        const dueDate = getDueDate(item);
        const assigned = getAssigned(item);

        return (
          <button
            key={item.id}
            className={styles.card}
            onClick={() => selectItem(item.id)}
          >
            <div className={styles.cardHeader}>
              <h3 className={styles.title}>{title}</h3>
              {(status || priority) && (
                <div className={styles.badges}>
                  {status && <Badge label={status} />}
                  {priority && <Badge label={priority} variant="priority" />}
                </div>
              )}
            </div>

            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

            <div className={styles.footer}>
              {dueDate && (
                <span className={styles.meta}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {dueDate}
                </span>
              )}
              {assigned && (
                <span className={styles.meta}>
                  <span
                    className={styles.avatar}
                    style={{ background: getPersonColor(assigned) }}
                  >
                    {getPersonInitials(assigned)}
                  </span>
                  {assigned}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
