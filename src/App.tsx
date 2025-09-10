import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { QueryProvider } from './api/providers/QueryProvider';
import { AppRoutes } from './routes';
import './App.css';

const App: React.FC = () => {
  return (
    <QueryProvider>
      <Router>
        <AppRoutes />
      </Router>
    </QueryProvider>
  );
};

export default App;
