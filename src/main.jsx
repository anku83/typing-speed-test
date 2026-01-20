import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

console.log('main.jsx loaded - starting imports...');

// Import App with error handling
import App from './App.jsx';

console.log('App imported successfully');

// Error boundary component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
          <h1>Something went wrong</h1>
          <p>{this.state.error?.toString()}</p>
          <button onClick={() => window.location.reload()}>Reload Page</button>
        </div>
      );
    }

    return this.props.children;
  }
}

const root = document.getElementById('root');
if (root) {
  try {
    console.log('Starting app render...');
    const rootElement = ReactDOM.createRoot(root);
    rootElement.render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>
    );
    console.log('App rendered successfully');
  } catch (error) {
    console.error('Failed to render app:', error);
    root.innerHTML = `
      <div style="padding: 20px; font-family: Arial, sans-serif;">
        <h1>Failed to load application</h1>
        <p>${error.message}</p>
        <pre>${error.stack}</pre>
        <button onclick="window.location.reload()">Reload Page</button>
      </div>
    `;
  }
} else {
  console.error('Root element not found!');
  document.body.innerHTML = '<h1>Root element not found!</h1>';
}


