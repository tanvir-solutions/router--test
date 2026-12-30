import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createHashRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Componant/Root/Root';
import Users from './Componant/Users/Users';
import Home from './Componant/Home/Home';

const router = createHashRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      {
        path: 'users',
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)