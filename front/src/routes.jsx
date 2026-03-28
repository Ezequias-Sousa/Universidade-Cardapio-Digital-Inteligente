import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { CustomerMenu } from './pages/CustomerMenu';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { Dashboard } from './pages/Dashboard';
import { MenuManager } from './pages/MenuManager';
import { TablesQR } from './pages/TablesQR';
import { Login } from './pages/Login';
import { ProtectedRoute } from './components/ProtectedRoute';

export const router = createBrowserRouter([
  // Área do cliente
  { path: '/',         element: <CustomerMenu /> },
  { path: '/checkout', element: <Checkout /> },
  { path: '/sucesso',  element: <OrderSuccess /> },
  { path: '/mesa/:number', element: <CustomerMenu /> },

  // Login
  { path: '/login',    element: <Login /> },

  // Área admin (Protegida)
  {
    path: '/admin',
    element: <ProtectedRoute />,
    children: [
      { index: true,          element: <Dashboard /> },
      { path: 'pedidos',      element: <Dashboard /> },
      { path: 'cardapio',     element: <MenuManager /> },
      { path: 'mesas',        element: <TablesQR /> },
    ],
  },

  { path: '*', element: <Navigate to="/" /> }
]);
