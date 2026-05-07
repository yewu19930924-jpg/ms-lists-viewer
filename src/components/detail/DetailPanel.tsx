import { useListStore } from '../../store/useListStore';
import PanelHeader from './PanelHeader';
import FieldRenderer from './FieldRenderer';
import styles from './DetailPanel.module.css';

export default function DetailPanel() {
  const isDetailPanelOpen = useListStore((s) => s.isDetailPanelOpen);
  const selectedItemId = useListStore((s) => s.selectedItemId);
  const lists = useListStore((s) => s.lists);
  const selectedListId = useListStore((s) => s.selectedListId);
  const closeDetailPanel = useListStore((s) => s.closeDetailPanel);

  const selectedList = lists.find((l) => l.id === selectedListId) ?? null;
  const selectedItem = selectedList?.items.find((i) => i.id === selectedItemId) ?? null;

  return (
    <>
      {isDetailPanelOpen && (
        <div className={styles.backdrop} onClick={closeDetailPanel} />
      )}
      <aside className={`${styles.panel} ${isDetailPanelOpen ? styles.open : ''}`}>
        <PanelHeader />
        {selectedItem ? (
          <div className={styles.body}>
            {selectedList?.columns.filter((c) => c.fieldName !== 'id').map((col) => (
              <FieldRenderer
                key={col.id}
                column={col}
                value={selectedItem.fields[col.fieldName]}
              />
            ))}
            <div className={styles.metadata}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Created</span>
                <span className={styles.metaValue}>
                  {new Date(selectedItem.created).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  {' by '}{selectedItem.createdBy}
                </span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Modified</span>
                <span className={styles.metaValue}>
                  {new Date(selectedItem.modified).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  {' by '}{selectedItem.modifiedBy}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.empty}>Select an item to view details.</div>
        )}
      </aside>
    </>
  );
}
