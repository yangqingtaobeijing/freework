'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CaseCard from '@/components/CaseCard';
import FilterBar from '@/components/FilterBar';
import casesData from '@/data/cases.json';
import styles from './page.module.css';

function CasesContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [activeRegion, setActiveRegion] = useState('all');
  const [activeFreelancerType, setActiveFreelancerType] = useState('all');

  const filteredCases = useMemo(() => {
    return casesData.filter(c => {
      if (activeRegion !== 'all' && c.region !== activeRegion) return false;
      if (activeCategory !== 'all' && c.category !== activeCategory) return false;
      if (activeCategory === 'freelancer' && activeFreelancerType !== 'all' && c.freelancerType !== activeFreelancerType) return false;
      return true;
    });
  }, [activeCategory, activeRegion, activeFreelancerType]);

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.header}>
            <h1 className="section__title">案例库</h1>
            <p className="section__subtitle">
              共 {casesData.length} 位提前退休者的真实故事，筛选你感兴趣的类别
            </p>
          </div>

          <FilterBar
            activeCategory={activeCategory}
            activeRegion={activeRegion}
            activeFreelancerType={activeFreelancerType}
            onCategoryChange={(v) => { setActiveCategory(v); setActiveFreelancerType('all'); }}
            onRegionChange={setActiveRegion}
            onFreelancerTypeChange={setActiveFreelancerType}
          />

          {filteredCases.length === 0 ? (
            <div className={styles.empty}>
              <p>😔 没有找到匹配的案例</p>
              <button className="btn btn--ghost" onClick={() => { setActiveCategory('all'); setActiveRegion('all'); setActiveFreelancerType('all'); }}>
                重置筛选
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredCases.map(person => (
                <CaseCard key={person.id} person={person} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function CasesPage() {
  return (
    <Suspense fallback={<div style={{minHeight:'100vh',background:'var(--bg-primary)'}} />}>
      <CasesContent />
    </Suspense>
  );
}
