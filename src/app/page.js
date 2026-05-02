import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import CaseCard from '@/components/CaseCard';
import CategoryCard from '@/components/CategoryCard';
import StatsPanel from '@/components/StatsPanel';
import { categories } from '@/data/categories';
import casesData from '@/data/cases.json';
import styles from './page.module.css';

export default function Home() {
  const featuredCases = casesData.filter(c => c.featured);
  const categoryCounts = {};
  categories.forEach(cat => {
    categoryCounts[cat.id] = casesData.filter(c => c.category === cat.id).length;
  });

  return (
    <>
      <Header />
      <main>
        <HeroSection totalCases={casesData.length} />

        {/* Stats Section */}
        <section className="section" id="stats-section">
          <div className="container">
            <StatsPanel cases={casesData} />
          </div>
        </section>

        {/* Categories Section */}
        <section className="section" id="categories-section">
          <div className="container">
            <h2 className="section__title">他们是怎么做到的？</h2>
            <p className="section__subtitle">按照实现提前退休的方式分类浏览</p>
            <div className={`${styles.categoryGrid} stagger-children`}>
              {categories.map(cat => (
                <CategoryCard key={cat.id} category={cat} count={categoryCounts[cat.id] || 0} />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Cases Section */}
        <section className="section" id="featured-section">
          <div className="container">
            <h2 className="section__title">精选案例</h2>
            <p className="section__subtitle">最具代表性的提前退休故事</p>
            <div className={`${styles.caseGrid} stagger-children`}>
              {featuredCases.map(person => (
                <CaseCard key={person.id} person={person} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
