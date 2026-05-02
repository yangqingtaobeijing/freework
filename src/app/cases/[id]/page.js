import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getCategoryById, getFreelancerTypeById } from '@/data/categories';
import casesData from '@/data/cases.json';
import styles from './page.module.css';

export function generateStaticParams() {
  return casesData.map(c => ({ id: c.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const person = casesData.find(c => c.id === id);
  if (!person) return {};
  return {
    title: `${person.name} — ${person.retiredAge} 岁提前退休 | FreeWork`,
    description: person.summary,
  };
}

export default async function CaseDetailPage({ params }) {
  const { id } = await params;
  const person = casesData.find(c => c.id === id);
  if (!person) notFound();

  const category = getCategoryById(person.category);
  const freelancerType = person.freelancerType ? getFreelancerTypeById(person.freelancerType) : null;
  const links = person.links ? Object.entries(person.links).filter(([, v]) => v) : [];

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={`container ${styles.container}`}>
          <Link href="/cases" className={styles.back}>← 返回案例库</Link>

          <div className={styles.hero}>
            <div className={styles.avatarWrap} style={{ '--cat-color': category?.color || '#8b5cf6' }}>
              <span className={styles.flag}>{person.flag}</span>
            </div>
            <div className={styles.info}>
              <h1 className={styles.name}>{person.name}</h1>
              {person.nickname && <p className={styles.nickname}>{person.nickname}</p>}
              <div className={styles.metaTags}>
                {category && (
                  <span className={styles.catTag} style={{ '--tag-color': category.color }}>{category.label}</span>
                )}
                {freelancerType && (
                  <span className={styles.catTag} style={{ '--tag-color': '#06b6d4' }}>{freelancerType.label}</span>
                )}
                <span className={styles.regionTag}>{person.flag} {person.country}</span>
              </div>
            </div>
            <div className={styles.ageBig}>
              <span className={styles.ageNum}>{person.retiredAge}</span>
              <span className={styles.ageLabel}>岁退休 · {person.retiredYear}年</span>
            </div>
          </div>

          <div className={styles.grid}>
            <article className={styles.story}>
              <h2 className={styles.sectionTitle}>📖 故事</h2>
              <p className={styles.storyText}>{person.story}</p>

              {person.tags && person.tags.length > 0 && (
                <div className={styles.storyTags}>
                  {person.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              )}
            </article>

            <aside className={styles.sidebar}>
              {person.financialDetails && (
                <div className={styles.finCard}>
                  <h3 className={styles.cardTitle}>💰 财务概况</h3>
                  <div className={styles.finGrid}>
                    {person.financialDetails.retirementFund && (
                      <div className={styles.finItem}>
                        <span className={styles.finLabel}>退休资金</span>
                        <span className={styles.finValue}>{person.financialDetails.retirementFund}</span>
                      </div>
                    )}
                    {person.financialDetails.annualSpending && (
                      <div className={styles.finItem}>
                        <span className={styles.finLabel}>年支出</span>
                        <span className={styles.finValue}>{person.financialDetails.annualSpending}</span>
                      </div>
                    )}
                    {person.financialDetails.savingsRate && (
                      <div className={styles.finItem}>
                        <span className={styles.finLabel}>储蓄率</span>
                        <span className={styles.finValue}>{person.financialDetails.savingsRate}</span>
                      </div>
                    )}
                    {person.financialDetails.incomeSource && (
                      <div className={styles.finItem}>
                        <span className={styles.finLabel}>收入来源</span>
                        <span className={styles.finValue}>{person.financialDetails.incomeSource}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {links.length > 0 && (
                <div className={styles.linksCard}>
                  <h3 className={styles.cardTitle}>🔗 相关链接</h3>
                  <div className={styles.linksList}>
                    {links.map(([key, url]) => (
                      <a key={key} href={url} target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                        <span className={styles.linkIcon}>
                          {key === 'website' && '🌐'}
                          {key === 'twitter' && '𝕏'}
                          {key === 'youtube' && '▶️'}
                          {key === 'product' && '📦'}
                        </span>
                        <span className={styles.linkText}>
                          {key === 'website' && '个人网站'}
                          {key === 'twitter' && 'Twitter / X'}
                          {key === 'youtube' && 'YouTube'}
                          {key === 'product' && '产品链接'}
                        </span>
                        <span className={styles.linkArrow}>↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
