import { useListStore } from '../../store/useListStore';
import SidebarHeader from '../sidebar/SidebarHeader';
import SiteSection from '../sidebar/SiteSection';
import styles from './Sidebar.module.css';

interface SidebarProps {
  isMobile: boolean;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isMobile, isOpen, onClose }: SidebarProps) {
  const sites = useListStore((s) => s.sites);
  const lists = useListStore((s) => s.lists);

  return (
    <>
      {isMobile && isOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)',
            zIndex: 'calc(var(--z-sidebar) - 1)',
          }}
          onClick={onClose}
        />
      )}
      <aside className={`${styles.sidebar} ${isMobile && isOpen ? styles.open : ''}`}>
        <SidebarHeader />
        <nav className={styles.nav}>
          {sites.map((site) => (
            <SiteSection
              key={site.id}
              site={site}
              lists={lists.filter((l) => l.siteId === site.id)}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}
