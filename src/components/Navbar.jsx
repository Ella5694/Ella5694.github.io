import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: '首页' },
  { to: '/projects/speed-vocab', label: '项目' },
  { to: '/blog', label: '博客' },
  { to: '/about', label: '关于' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'var(--bg-primary)', borderBottom: '1px solid var(--border)',
    }}>
      <div className="container" style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        height: 56,
      }}>
        <Link to="/" style={{
          fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)',
        }}>
          宗思宇
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: 20 }} className="desktop-nav">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              style={({ isActive }) => ({
                fontSize: '0.85rem',
                color: isActive ? 'var(--text-primary)' : 'var(--text-tertiary)',
                fontWeight: isActive ? 600 : 400,
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="mobile-menu-btn" style={{
          display: 'none', background: 'none', border: 'none',
          color: 'var(--text-secondary)', fontSize: '1.5rem', cursor: 'pointer',
        }}>
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="mobile-menu" style={{
          borderTop: '1px solid var(--border)', padding: '12px 20px',
          display: 'none',
        }}>
          {links.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} style={{
              display: 'block', padding: '8px 0', color: 'var(--text-secondary)',
              fontSize: '0.9rem',
            }}>
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 600px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .mobile-menu { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
