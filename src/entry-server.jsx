import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import Freelance from './components/Freelance';
import ErrorBoundary from './components/ErrorBoundary';

export function renderFreelance(lang = 'vi') {
  return renderToString(
    <StrictMode>
      <ErrorBoundary>
        <Freelance defaultLang={lang} />
      </ErrorBoundary>
    </StrictMode>
  );
}
