import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';

const navItems = [
  { label: 'Home', to: '/', icon: 'M3 12l9-9 9 9M9 21V9h6v12' },
  { label: 'Search', to: '/search', icon: 'M11 19a8 8 0 100-16 8 8 0 000 16zm8.5 2.5L21 21' },
  { label: 'Library', to: '/library', icon: 'M4 6h16M4 12h16M4 18h16' },
  { label: 'Liked', to: '/liked', icon: 'M12 21l-1.45-1.318C5.4 15.365 2 12.282 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.782-3.4 6.865-8.55 11.182L12 21z' },
  { label: 'Playlists', to: '/playlists', icon: 'M4 6h16M4 12h10m-10 6h16' },
  { label: 'Profile', to: '/profile', icon: 'M12 12a5 5 0 100-10 5 5 0 000 10zm-7 9a7 7 0 0114 0' },
];

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`relative w-full ${collapsed ? 'max-w-[84px]' : 'max-w-[260px]'} rounded-3xl p-4 transition-all duration-300`}> 
      <div className={`glass h-full rounded-2xl p-4 ${collapsed ? 'items-center' : ''} flex flex-col gap-6`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-brand-neon to-brand-purple shadow-neon flex-shrink-0" />
            {!collapsed && (
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">WebSong</p>
                <h2 className="text-lg font-semibold">Listen in style</h2>
              </div>
            )}
          </div>
          <button
            aria-label="Toggle sidebar"
            onClick={() => setCollapsed((s) => !s)}
            className="ml-2 rounded-full border border-white/8 bg-white/3 p-2 text-slate-200 hover:scale-105"
          >
            {collapsed ? '»' : '«'}
          </button>
        </div>

        <nav className="w-full flex-1 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white/6 text-white shadow-[0_20px_60px_rgba(45,154,255,0.18)]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <motion.span
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/3"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.18 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={item.icon} />
                </svg>
              </motion.span>
              {!collapsed && <motion.span whileHover={{ x: 6 }} transition={{ duration: 0.2 }}>{item.label}</motion.span>}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
