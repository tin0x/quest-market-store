import App from '@app/App.tsx';
import AuthProvider from '@app/providers/auth-provider/AuthProvider';
import ReduxProvider from '@app/providers/ReduxProvider.tsx';
import '@app/styles/tailwind.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReduxProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ReduxProvider>
  </StrictMode>,
);
