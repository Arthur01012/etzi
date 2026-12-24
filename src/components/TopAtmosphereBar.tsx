import { Link } from 'react-router-dom';
import { Heart, Moon, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/site';
import { ROUTES } from '../app/routes';
import type { ThemeMode } from '../hooks/useTheme';

interface TopAtmosphereBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  isRefugioActive: boolean;
}

export function TopAtmosphereBar({
  theme,
  onToggleTheme,
  isRefugioActive,
}: TopAtmosphereBarProps) {
  const isInk = theme === 'ink';

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated-strong)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 text-xs">
        <Link
          to={ROUTES.welcome.path}
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-offset-4"
        >
          <img
            src={siteConfig.icon}
            alt="My Melody"
            className="h-7 w-7 rounded-full border border-[var(--border-strong)] object-cover"
          />
          <span className="font-display text-lg font-semibold italic tracking-tight text-[var(--accent-strawberry)]">
            {siteConfig.name}
          </span>
          <span className="hidden text-[11px] text-[var(--text-muted)] sm:inline">
            {siteConfig.tagline}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {!isRefugioActive && (
            <Link
              to={ROUTES.refugio.path}
              className="surface-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent-strawberry-soft)] px-3.5 py-1.5 font-semibold text-[var(--text-primary)]"
            >
              <Heart className="h-3.5 w-3.5 fill-[var(--accent-strawberry)] text-[var(--accent-strawberry)]" />
              <span className="hidden sm:inline">Léeme cuando el día pese</span>
              <span className="sm:hidden">Refugio</span>
            </Link>
          )}

          <button
            onClick={onToggleTheme}
            aria-label={
              isInk
                ? 'Cambiar a atmósfera Fresa Pastel'
                : 'Cambiar a atmósfera Noche y Tinta'
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {isInk ? (
              <>
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-strawberry)]" />
                <span>Fresa Pastel</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--accent-crimson)]" />
                <span>Noche &amp; Tinta</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
