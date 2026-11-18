import { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from '@/components/ui/Button';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Anantrang application error boundary caught an error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md space-y-4">
            <span className="text-xs uppercase tracking-widest text-muted font-sans">
              Notice • Application State
            </span>
            <h1 className="font-serif text-3xl text-ink font-normal">
              An unexpected interruption occurred.
            </h1>
            <p className="text-sm text-muted leading-relaxed">
              We encountered a render error while accessing artisan cluster data. The state has been isolated.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <Button onClick={() => window.location.reload()} variant="primary">
                Reload Marketplace
              </Button>
              <Button onClick={() => (window.location.href = '/')} variant="secondary">
                Return to Home
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
