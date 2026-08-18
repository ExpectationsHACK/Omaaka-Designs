export default function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-skeleton bg-cream-soft ${className}`} />;
}
