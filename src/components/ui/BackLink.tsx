import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackLinkProps {
  to?: string;
  label?: string;
}

export function BackLink({ to = '/universo', label = 'Volver al menú' }: BackLinkProps) {
  return (
    <Link
      to={to}
      className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--accent-strawberry)] transition-opacity duration-150 hover:opacity-80"
    >
      <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:-translate-x-0.5" />
      {label}
    </Link>
  );
}
