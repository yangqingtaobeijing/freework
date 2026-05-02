'use client';

import { useMemo } from 'react';
import { categories } from '@/data/categories';
import styles from './StatsPanel.module.css';

export default function StatsPanel({ cases }) {
  const stats = useMemo(() => {
    const ages = cases.map(c => c.retiredAge);
    const avgAge = (ages.reduce((a, b) => a + b, 0) / ages.length).toFixed(1);
    const minAge = Math.min(...ages);
    const domestic = cases.filter(c => c.region === 'domestic').length;
    const international = cases.filter(c => c.region === 'international').length;

    // Most popular category
    const catCounts = {};
    cases.forEach(c => {
      catCounts[c.category] = (catCounts[c.category] || 0) + 1;
    });
    const topCatId = Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
    const topCat = categories.find(c => c.id === topCatId);

    return [
      { label: '收录案例', value: cases.length, suffix: '位', icon: '👥' },
      { label: '平均退休年龄', value: avgAge, suffix: '岁', icon: '🎯' },
      { label: '最年轻退休', value: minAge, suffix: '岁', icon: '⚡' },
      { label: '最热门方式', value: topCat?.label.split(' ').slice(1).join(' ') || '-', suffix: '', icon: '🏆' },
      { label: '国内案例', value: domestic, suffix: '位', icon: '🇨🇳' },
      { label: '海外案例', value: international, suffix: '位', icon: '🌍' },
    ];
  }, [cases]);

  return (
    <div className={styles.grid}>
      {stats.map((stat, i) => (
        <div key={i} className={styles.card}>
          <span className={styles.icon}>{stat.icon}</span>
          <div className={styles.value}>
            {stat.value}<span className={styles.suffix}>{stat.suffix}</span>
          </div>
          <div className={styles.label}>{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
