import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import DemandanteApp from './DemandanteApp';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DemandanteApp />
  </StrictMode>,
);
