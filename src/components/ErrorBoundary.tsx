import { Component, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { error: Error | null };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack?: string | null }): void {
    // Log before any throw — surface stays loud on white-screens
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.error) {
      return (
        <div className="p-6 max-w-xl mx-auto">
          <h1 className="text-lg font-semibold text-amber-400 mb-2">Something broke.</h1>
          <p className="text-sm text-zinc-400 mb-4">
            The app threw an error. Try a full reload — if it persists, paste this to Morty:
          </p>
          <pre className="text-xs bg-zinc-900 border border-zinc-800 p-3 rounded-lg overflow-auto whitespace-pre-wrap">
            {String(this.state.error.stack ?? this.state.error.message)}
          </pre>
          <button
            type="button"
            onClick={() => {
              this.setState({ error: null });
              window.location.assign('/');
            }}
            className="mt-4 inline-flex items-center justify-center min-h-11 px-4 rounded-lg bg-amber-500 text-black font-medium"
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
