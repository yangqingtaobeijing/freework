'use client';

import { categories, freelancerTypes } from '@/data/categories';
import styles from './FilterBar.module.css';

export default function FilterBar({ activeCategory, activeRegion, activeFreelancerType, onCategoryChange, onRegionChange, onFreelancerTypeChange }) {
  return (
    <div className={styles.bar}>
      {/* Region filter */}
      <div className={styles.group}>
        <span className={styles.label}>地区</span>
        <div className={styles.chips}>
          {[
            { id: 'all', label: '🌐 全部' },
            { id: 'domestic', label: '🇨🇳 国内' },
            { id: 'international', label: '🌍 海外' },
          ].map(r => (
            <button
              key={r.id}
              className={`${styles.chip} ${activeRegion === r.id ? styles.chipActive : ''}`}
              onClick={() => onRegionChange(r.id)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category filter */}
      <div className={styles.group}>
        <span className={styles.label}>退休方式</span>
        <div className={styles.chips}>
          <button
            className={`${styles.chip} ${activeCategory === 'all' ? styles.chipActive : ''}`}
            onClick={() => onCategoryChange('all')}
          >
            全部
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`${styles.chip} ${activeCategory === cat.id ? styles.chipActive : ''}`}
              style={{ '--chip-color': cat.color }}
              onClick={() => onCategoryChange(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Freelancer sub-type filter */}
      {activeCategory === 'freelancer' && (
        <div className={styles.group}>
          <span className={styles.label}>自由职业类型</span>
          <div className={styles.chips}>
            <button
              className={`${styles.chip} ${activeFreelancerType === 'all' ? styles.chipActive : ''}`}
              onClick={() => onFreelancerTypeChange('all')}
            >
              全部
            </button>
            {freelancerTypes.map(ft => (
              <button
                key={ft.id}
                className={`${styles.chip} ${activeFreelancerType === ft.id ? styles.chipActive : ''}`}
                onClick={() => onFreelancerTypeChange(ft.id)}
              >
                {ft.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
