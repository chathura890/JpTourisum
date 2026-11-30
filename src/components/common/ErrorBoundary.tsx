import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#1a3622] text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md bg-black/40 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#facc15] text-[#1a3622] flex items-center justify-center text-2xl mx-auto shadow-md">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </div>
            <h1 className="text-2xl font-black text-white">Something went wrong</h1>
            <p className="text-gray-300 text-xs leading-relaxed">
              An error occurred while loading the application. Please reload or reset cache.
            </p>
            {this.state.error && (
              <pre className="text-[10px] text-red-300 bg-black/60 p-3 rounded-xl overflow-x-auto text-left font-mono">
                {this.state.error.message}
              </pre>
            )}
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  localStorage.removeItem('jp_active_user');
                  window.location.href = window.location.origin + window.location.pathname;
                }}
                className="w-full py-3 bg-[#facc15] text-[#1a3622] font-black rounded-xl text-xs hover:bg-[#eab308] transition-all shadow-md"
              >
                Reload & Clear Cache
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
