import { useListStore } from '../../store/useListStore';
import type { List, ListItem } from '../../types';
import ColumnHeader from './ColumnHeader';
import Badge from '../common/Badge';
import styles from './TableView.module.css';

interface TableViewProps {
  list: List;
  items: ListItem[];
}

function formatCellValue(value: unknown): string {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  return String(value);
}

function isChoiceField(columnId: string): boolean {
  return columnId === 'col-status' || columnId === 'col-priority' || columnId === 'col-severity';
}

export default function TableView({ list, items }: TableViewProps) {
  const selectItem = useListStore((s) => s.selectItem);

  const visibleColumns = list.columns.filter((c) => c.fieldName !== 'description' && c.fieldName !== 'id');

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {visibleColumns.map((col) => (
              <ColumnHeader key={col.id} column={col} />
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.id}
              className={styles.row}
              onClick={() => selectItem(item.id)}
            >
              {visibleColumns.map((col) => {
                const val = item.fields[col.fieldName];
                const isBadge = isChoiceField(col.id);
                const isCurrency = col.type === 'currency';
                const display = formatCellValue(val);

                return (
                  <td key={col.id} className={styles.td}>
                    {isBadge && val ? (
                      <Badge label={String(val)} />
                    ) : isCurrency && typeof val === 'number' ? (
                      `$${val.toLocaleString()}`
                    ) : (
                      <span className={styles.cellText} title={display}>
                        {display}
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
