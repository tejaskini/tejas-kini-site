import { useEffect, useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Award, ArrowRight, BookOpen, Briefcase, Check, Code2, Download, ExternalLink, GraduationCap, Mail, MapPin, Phone, Send } from 'lucide-react';
import { api, assetUrl, fmtDate, useApi } from '../api.js';
import Section from '../components/Section.jsx';
import Markdown from '../components/Markdown.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import SpotlightCard from '../components/SpotlightCard.jsx';
import { AVAILABILITY } from '../availability.js';
import { skillGroupLabels, sdlcModes, sdlcPhases } from '../data/portfolioData.ts';

function Hero({ profile, skills }) {
  const status = profile.availability ? AVAILABILITY[profile.availability] : null;
  const socials = Object.entries(profile.socials || {}).filter(([, url]) => url);
  const skillNames = skills.map((skill) => skill.name);
  const profileResponse = {
    name: profile.name,
    headline: profile.headline,
    ...(profile.location ? { location: profile.location } : {}),
    ...(profile.availability && profile.availability !== 'hidden' ? { availability: profile.availability } : {}),
    ...(profile.email || profile.phone ? { contact: {
      ...(profile.email ? { email: profile.email } : {}),
      ...(profile.phone ? { phone: profile.phone } : {}),
    } } : {}),
    ...(profile.resumeUrl ? { resume: assetUrl(profile.resumeUrl) } : {}),
    ...(skillNames.length ? { skills: skillNames } : {}),
    ...(socials.length ? { links: Object.fromEntries(socials) } : {}),
  };

  return (
    <section className="grid gap-8 py-12 sm:py-16 lg:min-h-[calc(82vh-4rem)] lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:py-20">
      <div>
        {status?.text && (
          <div className={`mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${status.pill}`}>
            <span className={`h-2 w-2 rounded-full ${status.dot}`} />
            {status.text}
          </div>
        )}
        {profile.photoUrl && (
          <img src={assetUrl(profile.photoUrl)} alt={profile.name || ''} className="mb-6 h-36 w-36 rounded-full border border-slate-300 object-cover dark:border-slate-700 sm:h-48 sm:w-48 lg:h-56 lg:w-56" />
        )}
        <p className="mb-3 font-mono text-xs tracking-wide text-emerald-700 dark:text-emerald-400">PROFILE / 200 OK</p>
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{profile.name}</h1>
        {profile.headline && <p className="mt-4 max-w-2xl text-xl leading-relaxed text-slate-600 dark:text-slate-300 sm:text-2xl">{profile.headline}</p>}
        {profile.location && <p className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><MapPin size={16} />{profile.location}</p>}
        {skills.length > 0 && (
          <div className="mt-7">
            <p className="mb-2 font-mono text-xs text-slate-500">STACK</p>
            <div className="flex flex-wrap gap-2">
              {skills.slice(0, 6).map((skill) => (
                <span key={skill._id} className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-[#111714] dark:text-slate-200">{skill.name}</span>
              ))}
            </div>
          </div>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary"><Code2 size={16} />Projects</a>
          {profile.resumeUrl && <a href={assetUrl(profile.resumeUrl)} target="_blank" rel="noreferrer" className="btn-ghost"><Download size={16} />Resume</a>}
          <a href="#contact" className="btn-ghost"><Mail size={16} />Contact</a>
        </div>
        {socials.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {socials.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" className="rounded-md px-2 py-1 font-mono text-xs text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-emerald-700 dark:decoration-slate-700 dark:hover:text-emerald-400">
                {name}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#101613] shadow-xl shadow-black/10">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <span className="font-mono text-xs text-slate-300">GET /api/profile</span>
          <span className="font-mono text-xs text-emerald-400">application/json</span>
        </div>
        <pre aria-label="Profile response JSON" className="overflow-x-auto p-4 text-xs leading-6 text-slate-200 sm:p-5 sm:text-sm"><code>{JSON.stringify(profileResponse, null, 2)}</code></pre>
      </div>
    </section>
  );
}

function Skills({ skills }) {
  const normalizeCategory = (category) => {
    const key = (category || 'Other').trim().toLowerCase().replace(/\s+/g, ' ');
    if (key === 'language' || key === 'languages') return 'Languages';
    if (key === 'backend') return 'Backend';
    if (key === 'database' || key === 'databases') return 'Databases';
    if (['cloud', 'devops', 'cloud/devops', 'cloud & devops'].includes(key)) return 'Cloud/DevOps';
    if (key === 'tool' || key === 'tools') return 'Tools';
    return category || 'Other';
  };
  const groups = skills.reduce((result, skill) => {
    const category = normalizeCategory(skill.category);
    if (!result[category]) result[category] = [];
    result[category].push(skill);
    return result;
  }, {});
  const categories = [
    ...skillGroupLabels.filter((category) => groups[category]),
    ...Object.keys(groups).filter((category) => !skillGroupLabels.includes(category)),
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <div key={category} className="card">
          <h3 className="mb-4 font-mono text-sm font-semibold text-slate-700 dark:text-slate-200">{category}</h3>
          <ul className="flex flex-wrap gap-2">
            {groups[category].map((skill) => (
              <li key={skill._id} className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-[#0b0f0d] dark:text-slate-200">
                <span>{skill.name}</span>
                {skill.level != null && <span className="ml-2 font-mono text-xs text-slate-500 dark:text-slate-400">level {skill.level}/5</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Timeline({ items }) {
  return (
    <ol className="space-y-0 border-l border-slate-300 dark:border-slate-700">
        {items.map((experience) => (
          <li key={experience._id} className="relative pb-6 pl-6 last:pb-0 sm:pl-8">
            <span className="absolute -left-[5px] top-5 h-2.5 w-2.5 rounded-full border-2 border-emerald-700 bg-slate-50 dark:border-emerald-400 dark:bg-[#0b0f0d]" />
            <article className="card">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                  {fmtDate(experience.startDate)} — {fmtDate(experience.endDate)}
                </p>
                {experience.location && <p className="text-xs text-slate-500 dark:text-slate-400">{experience.location}</p>}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{experience.role}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{experience.company}</p>
              {experience.description && <Markdown className="mt-4 text-sm">{experience.description}</Markdown>}
            </article>
          </li>
        ))}
    </ol>
  );
}

function BuildProcess() {
  const [mode, setMode] = useState('withAI');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPointerOver, setIsPointerOver] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const phaseButtonRefs = useRef([]);
  const activePhase = sdlcPhases[activeIndex];
  const details = activePhase[mode];
  const progress = (activeIndex / (sdlcPhases.length - 1)) * 100;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPointerOver || hasFocusWithin) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % sdlcPhases.length);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPointerOver, hasFocusWithin]);

  const handlePhaseKeyDown = (event, index) => {
    const direction = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (direction === undefined) return;
    event.preventDefault();
    const nextIndex = (index + direction + sdlcPhases.length) % sdlcPhases.length;
    setActiveIndex(nextIndex);
    phaseButtonRefs.current[nextIndex]?.focus();
  };

  return (
    <Section id="how-i-build" eyebrow="PROCESS / SDLC" title="How I Build: AI-Assisted SDLC">
      <div
        className="space-y-6"
        onPointerEnter={() => setIsPointerOver(true)}
        onPointerLeave={() => setIsPointerOver(false)}
        onFocusCapture={() => setHasFocusWithin(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHasFocusWithin(false);
        }}
      >
        <div role="group" aria-label="Workflow comparison mode" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {Object.entries(sdlcModes).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={mode === value}
              onClick={() => setMode(value)}
              className={`card flex min-h-14 items-center justify-between text-left transition-colors ${value === 'withAI' ? 'border-emerald-600/50 bg-emerald-600/5 text-emerald-800 dark:border-emerald-400/50 dark:bg-emerald-400/5 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-200'} ${mode === value ? 'ring-2 ring-emerald-600 dark:ring-emerald-400' : 'hover:border-slate-400 dark:hover:border-slate-600'}`}
            >
              <span className="font-semibold">{label}</span>
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${mode === value ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-slate-300 dark:bg-slate-600'}`} />
            </button>
          ))}
        </div>

        <div className="relative">
          <div aria-hidden="true" className="sdlc-progress-track">
            <div className="sdlc-progress-fill" style={{ '--sdlc-progress': `${progress}%` }} />
          </div>
          <ol className="relative grid grid-cols-1 md:grid-cols-7">
            {sdlcPhases.map((phase, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={phase.id} className="min-w-0">
                  <button
                    ref={(element) => { phaseButtonRefs.current[index] = element; }}
                    type="button"
                    aria-pressed={isActive}
                    tabIndex={isActive ? 0 : -1}
                    aria-controls="sdlc-phase-detail"
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => handlePhaseKeyDown(event, index)}
                    className="grid min-h-14 w-full min-w-0 grid-cols-[2rem_minmax(0,1fr)] items-center gap-3 rounded-lg px-1 py-2 text-left md:min-h-20 md:grid-cols-1 md:grid-rows-[1.5rem_auto] md:justify-items-center md:gap-2 md:px-1 md:text-center"
                  >
                    <span className={`relative z-10 flex h-6 w-6 justify-self-center items-center justify-center rounded-full border font-mono text-[10px] ${isActive ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-[#07120d]' : 'border-slate-400 bg-slate-50 text-slate-600 dark:border-slate-600 dark:bg-[#0b0f0d] dark:text-slate-300'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={`min-w-0 whitespace-nowrap text-sm font-medium md:whitespace-normal ${isActive ? 'text-emerald-800 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-300'}`}>
                      {phase.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <article id="sdlc-phase-detail" className="card">
          <p className="mb-5 font-mono text-xs text-emerald-700 dark:text-emerald-400">
            {activePhase.title.toUpperCase()} / {sdlcModes[mode].toUpperCase()}
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            <div>
              <h3 className="mb-2 font-mono text-sm font-semibold text-slate-700 dark:text-slate-300">Activity</h3>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">{details.activity}</p>
            </div>
            <div>
              <h3 className="mb-2 font-mono text-sm font-semibold text-slate-700 dark:text-slate-300">Tools I use</h3>
              <ul className="flex flex-wrap gap-2">
                {details.tools.map((tool) => (
                  <li key={tool} className="rounded-md border border-slate-300 px-2 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300">{tool}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 font-mono text-sm font-semibold text-slate-700 dark:text-slate-300">What I verify</h3>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">{details.verify}</p>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}

const certificateIcons = {
  education: GraduationCap,
  internship: Briefcase,
  course: BookOpen,
};

function Certifications({ items }) {
  const groups = items.reduce((result, item) => {
    const category = item.category?.trim() || 'Other';
    if (!result[category]) result[category] = [];
    result[category].push(item);
    return result;
  }, {});

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {Object.entries(groups).map(([category, group]) => {
        const Icon = certificateIcons[category.toLowerCase()] || Award;
        return (
          <div key={category}>
            <h3 className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Icon size={16} className="text-emerald-700 dark:text-emerald-400" />{category}
            </h3>
            <div className="space-y-4">
              {group.map((item) => (
                <article key={item._id} className="card">
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.issuer}</p>
                  {item.issueDate && <p className="mt-3 font-mono text-xs text-slate-500">{fmtDate(item.issueDate)}</p>}
                  {item.description && <Markdown className="mt-3 text-sm">{item.description}</Markdown>}
                  {item.fileUrl && (
                    <a href={assetUrl(item.fileUrl)} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300">
                      Open certificate file <ExternalLink size={14} />
                    </a>
                  )}
                  {item.credentialUrl && (
                    <a href={item.credentialUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300">
                      Verify credential <ExternalLink size={14} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Contact({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', body: '' });
  const [status, setStatus] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await api('/messages', { method: 'POST', body: form });
      setStatus('sent');
      setForm({ name: '', email: '', body: '' });
    } catch (err) {
      setStatus(err.status === 429 ? 'Too many messages — try again later.' : err.message);
    }
  };
  return (
    <div className="grid gap-8 md:grid-cols-5">
      <div className="space-y-4 md:col-span-2">
        <p className="text-lg text-slate-600 dark:text-slate-300">Have a project in mind or just want to say hi? My inbox is always open — I'll get back to you soon.</p>
        {profile.email && (
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-sm text-slate-700 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-400">
            <span className="rounded-lg border border-slate-300 p-2 text-emerald-700 dark:border-slate-700 dark:text-emerald-400"><Mail size={18} /></span>{profile.email}
          </a>
        )}
        {profile.phone && (
          <a href={`tel:${profile.phone}`} className="flex items-center gap-3 text-sm text-slate-700 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-400">
            <span className="rounded-lg border border-slate-300 p-2 text-emerald-700 dark:border-slate-700 dark:text-emerald-400"><Phone size={18} /></span>{profile.phone}
          </a>
        )}
        {profile.location && (
          <p className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
            <span className="rounded-lg border border-slate-300 p-2 text-emerald-700 dark:border-slate-700 dark:text-emerald-400"><MapPin size={18} /></span>{profile.location}
          </p>
        )}
      </div>
      <div className="card overflow-hidden !p-0 md:col-span-3">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <span className="font-mono text-xs text-slate-700 dark:text-slate-200">POST /api/messages</span>
          <span className="font-mono text-xs text-slate-500">application/json</span>
        </div>
        <form onSubmit={submit} aria-busy={status === 'sending'} className="space-y-4 p-4 sm:p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="mb-1.5 block text-sm font-medium">Your name</span>
              <input required autoComplete="name" className="input !py-3" value={form.name} onChange={set('name')} />
            </label>
            <label>
              <span className="mb-1.5 block text-sm font-medium">Your email</span>
              <input required type="email" autoComplete="email" className="input !py-3" value={form.email} onChange={set('email')} />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Your message</span>
            <textarea required rows={5} className="input" value={form.body} onChange={set('body')} />
          </label>
          <button disabled={status === 'sending'} className="btn-primary w-full justify-center !py-3">
            {status === 'sent' ? <><Check size={16} />Message sent — thank you!</> : status === 'sending' ? 'Sending…' : <><Send size={16} />Send Message</>}
          </button>
          {status && status !== 'sending' && (
            <p role={status === 'sent' ? 'status' : 'alert'} aria-live="polite" className={`text-sm ${status === 'sent' ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              {status === 'sent' ? 'Message sent — thank you!' : status}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default function Home() {
  const profile = useOutletContext();
  const skills = useApi('/skills').data;
  const experience = useApi('/experience').data;
  const certificates = useApi('/certificates').data;
  const projects = useApi('/projects').data;
  const blogs = useApi('/blogs').data;
  if (!profile) {
    return <div className="flex min-h-[70vh] items-center justify-center"><div role="status" aria-label="Loading profile" className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent dark:border-emerald-400 dark:border-t-transparent" /></div>;
  }

  return (
    <>
      <Hero profile={profile} skills={skills || []} />
      {profile.bio && (
        <Section id="about" eyebrow="01 / ABOUT" title="About Me">
          <SpotlightCard className="!p-8"><Markdown className="prose-lg">{profile.bio}</Markdown></SpotlightCard>
        </Section>
      )}
      {skills?.length > 0 && <Section id="skills" eyebrow="02 / SKILLS" title="My Toolbox" subtitle="Technologies I use to bring ideas to life"><Skills skills={skills} /></Section>}
      {experience?.length > 0 && <Section id="experience" eyebrow="03 / EXPERIENCE" title="Where I've Worked"><Timeline items={experience} /></Section>}
      <BuildProcess />
      {certificates?.length > 0 && <Section id="certificates" eyebrow="04 / EDUCATION & CREDENTIALS" title="Education & Certifications"><Certifications items={certificates} /></Section>}
      {projects?.length > 0 && (
        <Section id="projects" eyebrow="05 / PROJECTS" title="Projects">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p._id} p={p} />)}</div>
        </Section>
      )}
      {blogs?.length > 0 && (
        <Section id="blog" eyebrow="06 / WRITING" title="Latest Posts">
          <div className="grid gap-6 md:grid-cols-3">
            {blogs.slice(0, 3).map((b) => (
              <SpotlightCard key={b._id} className="group">
                <Link to={`/blog/${b.slug}`} className="block">
                  <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">{fmtDate(b.publishedAt, { dateStyle: 'medium' })}</p>
                  <h3 className="mt-2 text-lg font-semibold transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-400">{b.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{b.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm text-emerald-700 dark:text-emerald-400">Read more <ArrowRight size={14} /></span>
                </Link>
              </SpotlightCard>
            ))}
          </div>
          <Link to="/blog" className="btn-ghost mt-8">All posts <ArrowRight size={14} /></Link>
        </Section>
      )}
      <Section id="contact" eyebrow="07 / CONTACT" title="Let's Work Together"><Contact profile={profile} /></Section>
    </>
  );
}
