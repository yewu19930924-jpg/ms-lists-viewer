import { useState, useEffect } from 'react';
import { useListStore } from '../../store/useListStore';
import Sidebar from './Sidebar';
import MainContent from './MainContent';
import DetailPanel from '../detail/DetailPanel';
import styles from './AppShell.module.css';

export default function AppShell() {
  const isDetailPanelOpen = useListStore((s) => s.isDetailPanelOpen);
  const closeDetailPanel = useListStore((s) => s.closeDetailPanel);
  const isMobileSidebarOpen = useListStore((s) => s.isMobileSidebarOpen);
  const closeMobileSidebar = useListStore((s) => s.closeMobileSidebar);
  const toggleMobileSidebar = useListStore((s) => s.toggleMobileSidebar);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (isDetailPanelOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isDetailPanelOpen]);

  return (
    <div className={styles.shell}>
      {isMobile && (
        <button
          className={styles.mobileToggle}
          onClick={toggleMobileSidebar}
          aria-label="Toggle sidebar"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      )}

      <Sidebar isMobile={isMobile} isOpen={isMobileSidebarOpen} onClose={closeMobileSidebar} />

      <MainContent />

      {(isDetailPanelOpen || isMobile) && (
        <div
          className={`${styles.backdrop} ${isDetailPanelOpen ? styles.backdropVisible : ''}`}
          onClick={closeDetailPanel}
        />
      )}

      <DetailPanel />
    </div>
  );
}
