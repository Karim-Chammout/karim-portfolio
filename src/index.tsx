import '@fontsource/ia-writer-quattro/400-italic.css';
import '@fontsource/ia-writer-quattro/400.css';
import '@fontsource/ia-writer-quattro/700.css';
import { Analytics } from '@vercel/analytics/react';
import { createRoot } from 'react-dom/client';

import App from './App';
import { ErrorBoundary } from './components';
import { ThemeProvider } from './globals/context';

const root = document.getElementById('root') as HTMLElement;
const app = createRoot(root);
app.render(
  <ThemeProvider>
    <ErrorBoundary>
      <App />
      <Analytics />
    </ErrorBoundary>
  </ThemeProvider>
);
