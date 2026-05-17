import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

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

function parseHighlights(meta) {
  try {
    return JSON.parse(meta.highlights || '[]');
  } catch { return []; }
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const [meta, setMeta] = useState({});
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    import(`../content/projects/${slug}.md?raw`)
      .then(m => {
        const { meta: mta, body: bd } = parseFrontmatter(m.default);
        setMeta(mta);
        setBody(bd);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="container section"><p style={{color:'var(--text-tertiary)'}}>加载中...</p></div>;
  if (!meta.title) return <div className="container section"><p>项目未找到</p></div>;

  const highlights = parseHighlights(meta);

  return (
    <div className="container section">
      <Link to="/" style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: 20, display: 'inline-block' }}>
        ← 返回首页
      </Link>

      <h1 style={{ marginBottom: 4 }}>{meta.title}</h1>
      <p style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem', marginBottom: 24 }}>
        {meta.role} · {meta.period}
      </p>

      <div className="highlight-box" style={{ marginBottom: 20 }}>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>{meta.summary}</p>
      </div>

      {highlights.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 32 }}>
          {highlights.map(h => (
            <div key={h.label} className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', color: 'var(--accent)', fontWeight: 700 }}>{h.label}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{h.desc}</div>
            </div>
          ))}
        </div>
      )}

      <div style={{
        lineHeight: 1.8, fontSize: '0.95rem',
      }}>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
      </div>
    </div>
  );
}
