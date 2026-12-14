import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { assetUrl, fmtDate, useApi } from '../api.js';
import Markdown from '../components/Markdown.jsx';

export default function BlogPost() {
  const { slug } = useParams();
  const { data: b, error } = useApi(`/blogs/${slug}`);
  if (error) return <p className="py-32 text-center text-slate-500">Post not found.</p>;
  if (!b) return <p className="py-32 text-center text-slate-500">Loading…</p>;
  return (
    <article className="mx-auto max-w-4xl py-10 sm:py-14">
      <Link to="/blog" className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-slate-500 hover:text-emerald-700 dark:hover:text-emerald-400"><ArrowLeft size={14} />ALL POSTS</Link>
      <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">{fmtDate(b.publishedAt, { dateStyle: 'long' })}</p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{b.title}</h1>
        {b.tags?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {b.tags.map((tag) => <li key={tag} className="rounded-md border border-slate-300 px-2 py-1 font-mono text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400">#{tag}</li>)}
          </ul>
        )}
      </header>
      {b.coverImage && <img src={assetUrl(b.coverImage)} alt={b.title} className="mt-8 w-full rounded-xl border border-slate-200 dark:border-slate-800" />}
      <Markdown className="prose-lg mt-8">{b.content}</Markdown>
    </article>
  );
}
