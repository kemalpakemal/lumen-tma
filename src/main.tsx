import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppRoot } from '@telegram-apps/telegram-ui';
import App from './App';
import '@telegram-apps/telegram-ui/dist/styles.css';
import './styles/tokens.css';
import './styles/app.css';
import './styles/visual-redesign.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRoot className="telegram-ui-root">
      <App />
    </AppRoot>
  </StrictMode>
);
