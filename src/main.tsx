import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {App} from './common/components/core';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App/>
  </StrictMode>,
);
