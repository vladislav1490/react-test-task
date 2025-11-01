import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { GameListPage } from '../../pages/GameListPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <GameListPage />,
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
