import styles from './Badge.module.css';

const STATUS_COLORS: Record<string, string> = {
  Active: 'active',
  'In Progress': 'inProgress',
  Resolved: 'info',
  Closed: 'closed',
  Done: 'done',
  'Not Started': 'notStarted',
  Blocked: 'blocked',
  Pending: 'pending',
  Available: 'available',
  Assigned: 'assigned',
  Repair: 'warning',
  Retired: 'closed',
};

const PRIORITY_COLORS: Record<string, string> = {
  Critical: 'critical',
  High: 'high',
  Normal: 'normal',
  Medium: 'normal',
  Low: 'low',
};

interface BadgeProps {
  label: string;
  variant?: 'auto' | 'status' | 'priority';
}

export default function Badge({ label, variant = 'auto' }: BadgeProps) {
  let colorClass = '';
  if (variant === 'priority' || (variant === 'auto' && PRIORITY_COLORS[label])) {
    colorClass = PRIORITY_COLORS[label] ?? '';
  } else {
    colorClass = STATUS_COLORS[label] ?? '';
  }

  return (
    <span className={`${styles.badge} ${colorClass ? styles[colorClass] : styles.default}`}>
      {label}
    </span>
  );
}
