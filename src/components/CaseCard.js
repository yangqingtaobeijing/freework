import Link from 'next/link';
import { getCategoryById, getFreelancerTypeById } from '@/data/categories';
import styles from './CaseCard.module.css';

export default function CaseCard({ person }) {
  const category = getCategoryById(person.category);
  const freelancerType = person.freelancerType ? getFreelancerTypeById(person.freelancerType) : null;

  const initials = person.name.slice(0, 2);
  const hasLinks = person.links && Object.values(person.links).some(Boolean);

  return (
    <Link href={`/cases/${person.id}`} className={`glass-card ${styles.card}`}>
      <div className={styles.top}>
        <div className={styles.avatar} style={{ '--cat-color': category?.color || '#8b5cf6' }}>
          <span>{person.flag}</span>
        </div>
        <div className={styles.meta}>
          <h3 className={styles.name}>{person.name}</h3>
          {person.nickname && <p className={styles.nickname}>{person.nickname}</p>}
        </div>
        <div className={styles.ageBadge} style={{ '--cat-color': category?.color || '#8b5cf6' }}>
          <span className={styles.ageNum}>{person.retiredAge}</span>
          <span className={styles.ageLabel}>岁退休</span>
        </div>
      </div>

      <p className={styles.summary}>{person.summary}</p>

      <div className={styles.tags}>
        {category && (
          <span className={styles.catTag} style={{ '--tag-color': category.color }}>
            {category.label}
          </span>
        )}
        {freelancerType && (
          <span className={styles.catTag} style={{ '--tag-color': '#06b6d4' }}>
            {freelancerType.label}
          </span>
        )}
      </div>

      <div className={styles.bottom}>
        <div className={styles.details}>
          {person.financialDetails?.savingsRate && (
            <span className={styles.detail}>储蓄率 {person.financialDetails.savingsRate}</span>
          )}
          <span className={styles.detail}>{person.flag} {person.country}</span>
        </div>
        {hasLinks && (
          <div className={styles.linkIcons}>
            {person.links.website && <span className={styles.linkDot} title="个人网站">🌐</span>}
            {person.links.product && <span className={styles.linkDot} title="产品">📦</span>}
            {person.links.youtube && <span className={styles.linkDot} title="YouTube">▶️</span>}
            {person.links.twitter && <span className={styles.linkDot} title="Twitter">𝕏</span>}
          </div>
        )}
      </div>
    </Link>
  );
}
