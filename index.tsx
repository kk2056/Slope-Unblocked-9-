
import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';

// Fix: Corrected ErrorBoundary to explicitly define state and make children optional to resolve TS errors
class ErrorBoundary extends React.Component<{ children?: React.ReactNode }, { hasError: boolean }> {
  // Explicitly declare state to resolve property missing errors
  state: { hasError: boolean } = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Critical Failure:", error, errorInfo);
  }

  render() {
    // Access state and props using standard patterns; optional children handled for safety
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black flex items-center justify-center">
          <h1 className="text-red-600 text-6xl font-bold">SYSTEM ERROR: BOOT FAILURE</h1>
        </div>
      );
    }
    return this.props.children || null;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error("Could not find root element");

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <HashRouter>
        <App />
      </HashRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
