const skillGroups = [
  {
    title: 'AI 技术认知与工具链',
    items: ['Claude', 'DeepSeek', 'GLM-4V', '豆包大模型', 'Dify', 'RAG'],
  },
  {
    title: '提示词工程',
    items: ['结构化 Prompt', '思维链 (CoT)', 'Few-Shot', '角色设定'],
  },
  {
    title: '产品设计与业务抽象',
    items: ['Figma', 'Draw.io', '需求分析', '交互原型', '竞品分析'],
  },
  {
    title: '极客开发与数据分析',
    items: ['Cursor', 'SQL', 'Python (Pandas)'],
  },
];

export default function About() {
  return (
    <div className="container section">
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent), var(--green))',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, color: '#fff', fontWeight: 700, marginBottom: 16,
        }}>ZS</div>
        <h1>宗思宇</h1>
        <p style={{ color: 'var(--accent)', fontSize: '1rem', marginBottom: 16 }}>
          AI产品经理实习生
        </p>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-tertiary)', maxWidth: 540, margin: '0 auto', lineHeight: 1.8 }}>
          太原理工大学 计科专业 大三在读（2027届）。相信<strong style={{color:'var(--text-primary)'}}>AI产品经理的核心不是会用AI，而是能用AI重新定义问题</strong>。
          当前聚焦 AI 教育产品方向，正在寻找 AI 产品实习机会。
        </p>
      </div>

      {/* Education */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: 8, marginBottom: 16 }}>教育经历</h2>
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>太原理工大学</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
            计算机科学与技术 · 本科 · 2027届
          </div>
        </div>
      </div>

      {/* Skills */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: 8, marginBottom: 16 }}>专业技能</h2>
        {skillGroups.map(g => (
          <div key={g.title} style={{ marginBottom: 16 }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>
              {g.title}
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {g.items.map(s => (
                <span className="tag" key={s}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Campus Activities */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: 8, marginBottom: 16 }}>校园经历</h2>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>程序爱好者协会 — 团支书</div>
          <ul style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', paddingLeft: 20, marginTop: 4 }}>
            <li>策划落地 10+ 场技术分享与编程竞赛主题活动</li>
            <li>主导社团招新及培训，管理 100+ 新成员信息入库与激活</li>
          </ul>
        </div>
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>院科学技术协会 — 成员</div>
          <ul style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', paddingLeft: 20, marginTop: 4 }}>
            <li>配合完成多次大型学术科技活动现场调度，累计服务 500+ 人次</li>
            <li>负责活动材料标准化文档管理，学期考核满分 (10/10)</li>
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center', paddingTop: 20, borderTop: '1px solid var(--border)' }}>
        <a href="/resume.pdf" className="btn-primary" target="_blank" style={{ fontSize: '0.9rem' }}>
          下载简历 PDF
        </a>
      </div>
    </div>
  );
}
