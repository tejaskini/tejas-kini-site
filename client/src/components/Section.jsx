export default function Section({ id, title, eyebrow, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-slate-200 py-14 dark:border-slate-800 sm:py-16">
      {title && (
        <div className="mb-8 sm:mb-10">
          {eyebrow && <p className="mb-2 font-mono text-xs tracking-wide text-emerald-700 dark:text-emerald-400">{eyebrow}</p>}
          <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">{subtitle}</p>}
        </div>
      )}
      {children}
    </section>
  );
}
