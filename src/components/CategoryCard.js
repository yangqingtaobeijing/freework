import Link from 'next/link';
import styles from './CategoryCard.module.css';

export default function CategoryCard({ category, count }) {
  return (
    <Link
      href={`/cases?category=${category.id}`}
      className={styles.card}
      style={{ '--cat-color': category.color }}
    >
      <div className={styles.icon}>{category.label.split(' ')[0]}</div>
      <div className={styles.content}>
        <h3 className={styles.title}>{category.label.split(' ').slice(1).join(' ')}</h3>
        <p className={styles.desc}>{category.desc}</p>
      </div>
      {count > 0 && <span className={styles.count}>{count} 位</span>}
    </Link>
  );
}
