import React from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider } from 'antd';
import { QueryProvider } from './api/providers/QueryProvider';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <QueryProvider>
      <ConfigProvider>
        <App />
      </ConfigProvider>
    </QueryProvider>
  </React.StrictMode>
);
