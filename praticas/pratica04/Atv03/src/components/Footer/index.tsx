import styles from './styles.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Atividade 03 {new Date().getFullYear()}</p>
    </footer>
  );
}