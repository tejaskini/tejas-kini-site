export default function SpotlightCard({ children, className = '' }) {
  return <div className={`card ${className}`}>{children}</div>;
}
