import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Code2, ExternalLink } from 'lucide-react';
import { assetUrl, useApi } from '../api.js';
import Markdown from '../components/Markdown.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data: p, error } = useApi(`/projects/${slug}`);
  if (error) return <p className="py-32 text-center text-slate-500">Project not found.</p>;
  if (!p) return <p className="py-32 text-center text-slate-500">Loading…</p>;
  return (
    <article className="mx-auto max-w-4xl py-10 sm:py-14">
      <Link to="/#projects" className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-slate-500 hover:text-emerald-700 dark:hover:text-emerald-400"><ArrowLeft size={14} />ALL PROJECTS</Link>
      <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="mb-3 font-mono text-xs text-emerald-700 dark:text-emerald-400">PROJECT / DETAIL</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">{p.title}</h1>
        {p.summary && <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{p.summary}</p>}
        <div className="mt-5 flex flex-wrap gap-2">
          {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-primary"><ExternalLink size={16} />Live Demo</a>}
          {p.sourceUrl && <a href={p.sourceUrl} target="_blank" rel="noreferrer" className="btn-ghost"><Code2 size={16} />Source Code</a>}
        </div>
        {p.techStack?.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {p.techStack.map((technology) => <li key={technology} className="rounded-md border border-slate-300 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300">{technology}</li>)}
          </ul>
        )}
      </header>
      {p.coverImage && <img src={assetUrl(p.coverImage)} alt={p.title} className="mt-8 w-full rounded-xl border border-slate-200 dark:border-slate-800" />}
      {p.description && <Markdown className="prose-lg mt-8">{p.description}</Markdown>}
    </article>
  );
}
