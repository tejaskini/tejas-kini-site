import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Code2, ExternalLink } from 'lucide-react';
import { assetUrl } from '../api.js';

export default function ProjectCard({ p }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden !p-0">
      {p.coverImage && (
        <img src={assetUrl(p.coverImage)} alt={p.title} loading="lazy" className="aspect-video w-full border-b border-slate-200 object-cover dark:border-slate-800" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold">{p.title}</h3>
          {p.featured && <span className="shrink-0 rounded-md border border-emerald-700/30 bg-emerald-700/10 px-2 py-1 font-mono text-[10px] text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">FEATURED</span>}
        </div>
        {p.summary && <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{p.summary}</p>}
        {p.techStack?.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 font-mono text-[10px] text-slate-500">STACK</p>
            <ul className="flex flex-wrap gap-1.5">
              {p.techStack.map((technology) => (
                <li key={technology} className="rounded-md border border-slate-300 px-2 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300">{technology}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-ghost !min-h-9 !px-3"><ExternalLink size={14} />Live Demo</a>}
          {p.sourceUrl && <a href={p.sourceUrl} target="_blank" rel="noreferrer" className="btn-ghost !min-h-9 !px-3"><Code2 size={14} />Source</a>}
          <Link to={`/projects/${p.slug}`} className="btn-ghost !min-h-9 !px-3"><BookOpen size={14} />Details<ArrowUpRight size={14} /></Link>
        </div>
      </div>
    </article>
  );
}
