import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useApi } from '../api.js';
import { navigation } from '../data/portfolioData.ts';

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    document.documentElement.classList.toggle('dark', !dark);
    localStorage.theme = dark ? 'light' : 'dark';
    setDark(!dark);
  };
  return (
    <button onClick={toggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`} className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:text-emerald-300">
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export default function Layout() {
  const { data: profile } = useApi('/profile');
  const [open, setOpen] = useState(false);

  const nav = navigation.map(({ label, href }) => (
    <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-md px-2 py-1.5 text-sm text-slate-600 hover:bg-slate-100 hover:text-emerald-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-emerald-300">
      {label}
    </a>
  ));

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-slate-50/95 backdrop-blur dark:border-slate-800 dark:bg-[#0b0f0d]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="font-mono text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            <span className="text-emerald-700 dark:text-emerald-400">{profile?.name?.split(' ')[0] || 'Portfolio'}</span><span className="text-slate-400"> /</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">{nav}<ThemeToggle /></nav>
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="rounded-lg border border-slate-300 p-2 dark:border-slate-700">{open ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
        </div>
        {open && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="flex flex-col border-t border-slate-200 px-4 py-3 dark:border-slate-800 lg:hidden">
            {nav}
          </nav>
        )}
      </header>
      <main className="mx-auto max-w-6xl px-4 sm:px-6"><Outlet context={profile} /></main>
      <footer className="mt-20 border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800">
        <p><span className="text-slate-700 dark:text-slate-300">{profile?.name}</span> · © {new Date().getFullYear()}</p>
        <NavLink to="/admin" className="mt-2 inline-block font-mono text-xs text-slate-500 hover:text-emerald-700 dark:hover:text-emerald-400">Admin</NavLink>
      </footer>
    </div>
  );
}
