import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { categories, freelancerTypes } from '@/data/categories';
import styles from './page.module.css';

export const metadata = {
  title: '关于 FreeWork — 提前退休案例展示',
  description: '了解 FreeWork 项目的初衷、分类体系和数据来源。',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={`container ${styles.container}`}>
          <h1 className={styles.title}>
            关于 <span className="gradient-text">FreeWork</span>
          </h1>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>📌 项目初衷</h2>
            <p className={styles.text}>
              FreeWork 旨在汇集国内外年轻人提前退休的真实案例，帮助更多人了解实现财务自由的多种路径。
              我们相信，通过展示这些真实的故事和策略，可以启发更多人重新思考金钱与生活的关系。
            </p>
            <p className={styles.text}>
              这不是鼓励所有人都去追求提前退休，而是展示一种可能性——当你拥有了财务自由，
              你可以选择做自己真正热爱的事情。
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>📂 分类体系</h2>
            <p className={styles.text}>我们将提前退休的方式分为以下几大类：</p>
            <div className={styles.catGrid}>
              {categories.map(cat => (
                <div key={cat.id} className={styles.catItem} style={{ '--cat-color': cat.color }}>
                  <span className={styles.catIcon}>{cat.label.split(' ')[0]}</span>
                  <div>
                    <strong>{cat.label.split(' ').slice(1).join(' ')}</strong>
                    <p className={styles.catDesc}>{cat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>👩‍💻 自由职业者细分</h2>
            <p className={styles.text}>对于自由职业者，我们进一步按照职业类型细分：</p>
            <div className={styles.ftGrid}>
              {freelancerTypes.map(ft => (
                <div key={ft.id} className={styles.ftItem}>
                  <span>{ft.label}</span>
                  <span className={styles.ftDesc}>{ft.desc}</span>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>📊 什么是 FIRE？</h2>
            <p className={styles.text}>
              FIRE 代表 <strong>Financial Independence, Retire Early</strong>（财务独立，提前退休）。
              核心原则包括：
            </p>
            <ul className={styles.list}>
              <li><strong>4% 法则</strong>：当你的投资组合达到年支出的 25 倍时，每年提取 4% 理论上可支持 30+ 年的生活</li>
              <li><strong>高储蓄率</strong>：存下收入的 50%-70%+ 以加速积累</li>
              <li><strong>指数基金投资</strong>：低成本、分散化的长期投资策略</li>
              <li><strong>降低生活成本</strong>：通过极简生活或地理套利减少支出</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>⚠️ 免责声明</h2>
            <p className={styles.text}>
              本网站展示的案例基于公开信息整理，仅供参考和启发。每个人的财务状况和风险承受能力不同，
              请勿盲目模仿。投资有风险，请在做出重大财务决策前咨询专业顾问。
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
