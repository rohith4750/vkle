import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../pages/Dashboard';
import Customers from '../pages/Customers';
import Products from '../pages/Products';
import Bills from '../pages/Bills';
import Categories from '../pages/Categories';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="customers" element={<Customers />} />
        <Route path="products" element={<Products />} />
        <Route path="categories" element={<Categories />} />
        <Route path="bills" element={<Bills />} />
        <Route path="payments" element={<div>Payments Page - Coming Soon</div>} />
        <Route path="inventory" element={<div>Inventory Page - Coming Soon</div>} />
        <Route path="reports" element={<div>Reports Page - Coming Soon</div>} />
        <Route path="settings" element={<div>Settings Page - Coming Soon</div>} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
