import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';
import { AuthProvider } from './context/AuthContext.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import AdminLogin from './pages/admin/AdminLogin.jsx';
import DashboardHome from './pages/admin/DashboardHome.jsx';
import CrudPage from './pages/admin/CrudPage.jsx';
const Home = lazy(() => import('./pages/Home.jsx'));
const BlogDetail = lazy(() => import('./pages/BlogDetail.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
createRoot(document.getElementById('root')).render(
  <React.StrictMode><HelmetProvider><AuthProvider><BrowserRouter><ScrollToTop/><Suspense fallback={<div className="grid min-h-screen place-items-center bg-warmSkin text-darkWood">Loading Aadithya’s story…</div>}><Routes><Route element={<MainLayout/>}><Route path="/" element={<Home/>}/><Route path="/blog/:id" element={<BlogDetail/>}/></Route><Route path="/admin" element={<AdminLogin/>}/><Route path="/admin" element={<ProtectedRoute><AdminLayout/></ProtectedRoute>}><Route path="dashboard" element={<DashboardHome/>}/>{['projects','blogs','skills','experience','certifications','messages'].map((m)=><Route key={m} path={m} element={<CrudPage module={m}/>}/>)}</Route><Route path="*" element={<NotFound/>}/></Routes></Suspense></BrowserRouter></AuthProvider></HelmetProvider>
  </React.StrictMode>
);
