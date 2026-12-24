import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[Luzecita ErrorBoundary]', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto flex min-h-[60svh] max-w-md flex-col items-center justify-center px-4 text-center">
          <h2 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
            Algo tropezó en esta página
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            No se perdió nada de tu contenido. Recarga este rincón para seguir explorando.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="surface-pill mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-strawberry)] px-5 py-2.5 text-xs font-semibold text-[var(--btn-text)]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Recargar página
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
