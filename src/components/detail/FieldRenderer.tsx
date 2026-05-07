import type { Column } from '../../types';
import Badge from '../common/Badge';
import styles from './FieldRenderer.module.css';

interface FieldRendererProps {
  column: Column;
  value: unknown;
}

function getPersonInitials(name: string): string {
  const parts = name.split(' ');
  return parts.map((p) => p[0]).join('').slice(0, 2).toUpperCase();
}

function getPersonColor(name: string): string {
  const colors = ['#0071E3', '#FF9500', '#34C759', '#FF3B30', '#AF52DE', '#5AC8FA'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

function formatDate(value: string): string {
  try {
    const d = new Date(value);
    const now = new Date();
    const diff = d.getTime() - now.getTime();
    const absDays = Math.abs(Math.round(diff / 86400000));
    const rel = diff > 0 ? `in ${absDays} days` : diff < 0 ? `${absDays} days ago` : 'today';
    return `${d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} (${rel})`;
  } catch {
    return value;
  }
}

export default function FieldRenderer({ column, value }: FieldRendererProps) {
  if (value === null || value === undefined || value === '') {
    return (
      <div className={styles.field}>
        <span className={styles.label}>{column.name}</span>
        <span className={styles.empty}>—</span>
      </div>
    );
  }

  const renderValue = () => {
    switch (column.type) {
      case 'choice':
        return <Badge label={String(value)} />;
      case 'person':
        return (
          <div className={styles.person}>
            <span className={styles.avatar} style={{ background: getPersonColor(String(value)) }}>
              {getPersonInitials(String(value))}
            </span>
            <span>{String(value)}</span>
          </div>
        );
      case 'date':
        return <span className={styles.date}>{formatDate(String(value))}</span>;
      case 'currency':
        return <span>${Number(value).toLocaleString()}</span>;
      case 'url':
        return <a href={String(value)} target="_blank" rel="noopener noreferrer" className={styles.link}>{String(value)}</a>;
      case 'multiLine':
        return <pre className={styles.multiline}>{String(value)}</pre>;
      case 'boolean':
        return (
          <span className={String(value) === 'true' ? styles.boolOn : styles.boolOff}>
            {String(value) === 'true' ? 'Yes' : 'No'}
          </span>
        );
      case 'number':
        return <span>{typeof value === 'number' ? value.toLocaleString() : String(value)}</span>;
      default:
        return <span>{String(value)}</span>;
    }
  };

  return (
    <div className={styles.field}>
      <span className={styles.label}>{column.name}</span>
      <div className={styles.value}>{renderValue()}</div>
    </div>
  );
}
