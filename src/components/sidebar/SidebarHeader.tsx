import styles from './SidebarHeader.module.css';

export default function SidebarHeader() {
  return (
    <div className={styles.header}>
      <div className={styles.logo}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect width="28" height="28" rx="7" fill="#0071E3" />
          <path d="M8 10h12M8 14h12M8 18h8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
      <div className={styles.titleBlock}>
        <h1 className={styles.title}>Lists</h1>
        <p className={styles.subtitle}>Microsoft Lists Viewer</p>
      </div>
    </div>
  );
}
