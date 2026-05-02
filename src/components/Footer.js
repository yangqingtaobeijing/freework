import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <span className={styles.logo}>🔥 Free<span className="gradient-text">Work</span></span>
          <p className={styles.desc}>展示国内外年轻人提前退休的真实案例</p>
        </div>
        <div className={styles.links}>
          <Link href="/">首页</Link>
          <Link href="/cases">案例库</Link>
          <Link href="/about">关于</Link>
        </div>
        <div className={styles.copy}>
          <p>© {new Date().getFullYear()} FreeWork. Built with ❤️</p>
        </div>
      </div>
    </footer>
  );
}
