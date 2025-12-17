import React from "react";

type ErrorBoundaryProps = {
  componentName?: string;
  children: React.ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
  errorMessage?: string;
};

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { hasError: true, errorMessage: error instanceof Error ? error.message : String(error) };
  }

  componentDidCatch(error: unknown, errorInfo: unknown) {
    // eslint-disable-next-line no-console
    console.error("ErrorBoundary caught: ", { error, errorInfo, component: this.props.componentName });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="m-4 p-4 border border-red-300 bg-red-50 text-red-800 rounded">
          <div className="font-semibold">Falha ao renderizar {this.props.componentName ?? "um bloco"}</div>
          {this.state.errorMessage && (
            <div className="mt-1 text-sm whitespace-pre-wrap">{this.state.errorMessage}</div>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}


 