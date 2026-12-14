import { Link } from 'react-router-dom';
import { assetUrl, fmtDate, useApi } from '../api.js';
import Section from '../components/Section.jsx';

export default function Blog() {
  const { data: blogs } = useApi('/blogs');
  return (
    <Section eyebrow="WRITING / INDEX" title="Blog" subtitle="Notes on building software">
      {!blogs ? <p className="text-slate-500">Loading…</p> : blogs.length === 0 ? <p className="text-slate-500">No posts yet.</p> : (
        <div className="space-y-4">
          {blogs.map((b) => (
            <Link key={b._id} to={`/blog/${b.slug}`} className="card group flex flex-col gap-5 transition-colors hover:border-emerald-700/50 sm:flex-row">
              {b.coverImage && <img src={assetUrl(b.coverImage)} alt={b.title} loading="lazy" className="h-40 w-full rounded-lg object-cover sm:w-60" />}
              <div className="min-w-0">
                <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">{fmtDate(b.publishedAt, { dateStyle: 'medium' })}</p>
                <h2 className="mt-2 text-xl font-semibold group-hover:text-emerald-700 dark:group-hover:text-emerald-400">{b.title}</h2>
                {b.excerpt && <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{b.excerpt}</p>}
                {b.tags?.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{b.tags.map((tag) => <span key={tag} className="rounded-md border border-slate-300 px-2 py-1 font-mono text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400">#{tag}</span>)}</div>}
              </div>
            </Link>
          ))}
        </div>
      )}
    </Section>
  );
}
