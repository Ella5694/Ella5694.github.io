import { Link } from 'react-router-dom';

const skills = ['AI产品', 'Prompt Engineering', 'Dify / RAG', 'Claude', 'DeepSeek', 'Figma'];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{
        textAlign: 'center', padding: '100px 0 80px',
      }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 8 }}>
            宗思宇
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--accent)', marginBottom: 12 }}>
            AI产品经理 · 打造有灵魂的产品
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-tertiary)', marginBottom: 20 }}>
            太原理工大学 · 计算机科学与技术 · 大三 · 2027届
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
            {skills.map(s => (
              <span className="tag" key={s}>{s}</span>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
            <Link to="/projects/speed-vocab" className="btn-primary">查看项目 →</Link>
            <a href="/resume.pdf" className="btn-secondary" target="_blank">下载简历</a>
          </div>
        </div>
      </section>

      {/* Project Preview */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: 32 }}>项目经历</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            <div className="card">
              <h3 style={{ marginBottom: 6 }}>🚀 极速背单词</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: 8 }}>
                产品负责人 · 2025.12 · 3周交付MVP
              </p>
              <p style={{ fontSize: '0.85rem', marginBottom: 12 }}>
                针对背词用户"节奏失控"痛点，设计"强制节拍"核心机制，用Claude快速验证并落地Demo。
              </p>
              <Link to="/projects/speed-vocab" style={{ fontSize: '0.85rem' }}>查看详情 →</Link>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 6 }}>🧠 AI错题解析助手</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: 8 }}>
                独立策划 · 2026.01 - 至今
              </p>
              <p style={{ fontSize: '0.85rem', marginBottom: 12 }}>
                针对教育AI"直接给答案"的痛点，设计苏格拉底式引导理念，双模型异步协作架构。
              </p>
              <Link to="/projects/error-helper" style={{ fontSize: '0.85rem' }}>查看详情 →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
