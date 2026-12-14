import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';

export default function MarkdownRenderer({ children, className = '' }) {
  return (
    <div className={`prose prose-zinc max-w-none dark:prose-invert prose-a:text-emerald-700 dark:prose-a:text-emerald-400 prose-pre:bg-[#101613] ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>{children || ''}</ReactMarkdown>
    </div>
  );
}
