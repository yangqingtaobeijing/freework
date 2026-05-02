'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './HeroSection.module.css';

export default function HeroSection({ totalCases }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = totalCases;
    const duration = 1200;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [totalCases]);

  return (
    <section className={styles.hero}>
      <div className={styles.bgOrbs}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
      </div>
      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          已收录 <strong>{count}</strong> 位提前退休者
        </div>
        <h1 className={styles.title}>
          他们年轻时
          <br />
          <span className="gradient-text">就实现了自由</span>
        </h1>
        <p className={styles.desc}>
          探索国内外年轻人提前退休的真实案例，了解他们通过投资理财、独立开发、
          <br className={styles.brDesktop} />
          自由职业、内容创作等方式，实现财务自由和时间自由的故事。
        </p>
        <div className={styles.actions}>
          <Link href="/cases" className="btn btn--primary">
            浏览案例库 →
          </Link>
          <Link href="/about" className="btn btn--ghost">
            了解更多
          </Link>
        </div>
      </div>
    </section>
  );
}
