export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '24px 0',
      textAlign: 'center',
    }}>
      <div className="container" style={{
        display: 'flex', justifyContent: 'center', gap: 20,
        flexWrap: 'wrap',
      }}>
        <a href="https://github.com/Ella5694" target="_blank" rel="noopener noreferrer"
          style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
          GitHub
        </a>
        <a href="mailto:725627020@qq.com"
          style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
          Email
        </a>
      </div>
      <div style={{ marginTop: 8, fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>
        © {new Date().getFullYear()} 宗思宇
      </div>
    </footer>
  );
}
