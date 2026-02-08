import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import MainPage from './routes/MainPage.jsx'
import SearchPage from './routes/SearchPage.jsx'
import ProductDetailsPage from './routes/ProductDetailsPage.jsx'
import AdminPage from './routes/AdminPage.jsx'
import CreateProductPage from './routes/CreateProductPage.jsx'

import 'bootstrap/dist/css/bootstrap.min.css';

const router = createBrowserRouter([
  {
    path: "/login",
    element: <div>login page</div>
  },
  {
    path: "/anasayfa",
    element: <MainPage />
  },
  {
    path: "/arama",
    element: <SearchPage />
  },
  {
    path: "/detay",
    element: <ProductDetailsPage />
  },
  {
    path: "/detay/:id",
    element: <ProductDetailsPage />
  },
  {
    path: "/admin",
    element: <AdminPage />
  },
  {
    path: "/yeni",
    element: <CreateProductPage />
  }

])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
