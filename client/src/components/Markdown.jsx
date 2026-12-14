import { lazy, Suspense } from 'react';

const MarkdownRenderer = lazy(() => import('./MarkdownRenderer.jsx'));

export default function Markdown({ children, className = '' }) {
  return (
    <Suspense fallback={<div aria-busy="true" className={`min-h-5 ${className}`} />}>
      <MarkdownRenderer className={className}>{children}</MarkdownRenderer>
    </Suspense>
  );
}
