import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

function parseFrontmatter(raw) {
  const lines = raw.split('\n');
  if (lines[0].trim() !== '---') return { meta: {}, body: raw };
  const end = lines.indexOf('---', 1);
  if (end === -1) return { meta: {}, body: raw };
  const meta = {};
  lines.slice(1, end).forEach(line => {
    const m = line.match(/^(\w+):\s*(.+)/);
    if (m) meta[m[1]] = m[2].trim();
  });
  const body = lines.slice(end + 1).join('\n');
  return { meta, body };
}

const blogFiles = [
  { file: 'ai-sandwich', title: 'AI Sandwich：PM在AI时代的独特价值定位' },
  { file: 'context-density', title: '上下文信息密度最大化：Generic Agent的第一性原理' },
  { file: 'speed-vocab-retro', title: '从0到1做AI产品：极速背单词的22天复盘' },
];

export default function BlogList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    Promise.all(
      blogFiles.map(b =>
        import(`../content/blog/${b.file}.md?raw`).then(m => {
          const { meta, body } = parseFrontmatter(m.default);
          return { ...b, ...meta, body };
        })
      )
    ).then(setPosts);
  }, []);

  return (
    <div className="container section">
      <h1 style={{ marginBottom: 32 }}>思考与记录</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {posts.map((post, i) => (
          <div key={i} className="card">
            <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: 4 }}>
              {post.date}
            </div>
            <h3 style={{ marginBottom: 6, color: 'var(--accent)' }}>{post.title}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', marginBottom: 10 }}>
              {post.excerpt}
            </p>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
              {(post.tags || '').split(',').map(t => t.trim()).filter(Boolean).map(t => (
                <span className="tag" key={t} style={{ fontSize: '0.7rem' }}>{t}</span>
              ))}
            </div>
            <details style={{ cursor: 'pointer' }}>
              <summary style={{ fontSize: '0.85rem', color: 'var(--accent)' }}>展开阅读</summary>
              <div style={{ marginTop: 12, lineHeight: 1.8, fontSize: '0.9rem' }}>
                <ReactMarkdown>{post.body}</ReactMarkdown>
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}
