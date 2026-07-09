import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import AdminRoute from './routes/AdminRoute';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

import ProductsPage from './pages/products/ProductsPage';
import ProductDetailPage from './pages/products/ProductDetailPage';
import ProductFormPage from './pages/products/ProductFormPage';

import ServicesPage from './pages/services/ServicesPage';
import ServiceDetailPage from './pages/services/ServiceDetailPage';
import ServiceFormPage from './pages/services/ServiceFormPage';

import BookingDetailPage from './pages/bookings/BookingDetailPage';
import MessagesPage from './pages/messages/MessagesPage';
import ProfilePage from './pages/profile/ProfilePage';
import EditProfilePage from './pages/profile/EditProfilePage';

import DashboardOverview from './pages/dashboard/DashboardOverview';
import MyProductsPage from './pages/dashboard/MyProductsPage';
import MyServicesPage from './pages/dashboard/MyServicesPage';
import MyBookingsPage from './pages/dashboard/MyBookingsPage';
import FavoritesPage from './pages/dashboard/FavoritesPage';
import NotificationsPage from './pages/dashboard/NotificationsPage';
import NewListingChoicePage from './pages/dashboard/NewListingChoicePage';

import AdminOverview from './pages/admin/AdminOverview';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminListingsPage from './pages/admin/AdminListingsPage';
import AdminReportsPage from './pages/admin/AdminReportsPage';

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { borderRadius: '12px', fontSize: '14px', boxShadow: '0 4px 24px -4px rgba(10,46,27,0.18)' },
        }}
      />
      <Routes>
        {/* ── Public site ──────────────────────────────────── */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:id" element={<ServiceDetailPage />} />
          <Route path="/profile/:id" element={<ProfilePage />} />

          {/* Auth-required, but shares the main site chrome */}
          <Route element={<ProtectedRoute />}>
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/bookings/:id" element={<BookingDetailPage />} />
          </Route>
        </Route>

        {/* ── Auth pages ───────────────────────────────────── */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
        </Route>

        {/* ── User dashboard ───────────────────────────────── */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardOverview />} />
            <Route path="/dashboard/products" element={<MyProductsPage />} />
            <Route path="/dashboard/services" element={<MyServicesPage />} />
            <Route path="/dashboard/bookings" element={<MyBookingsPage />} />
            <Route path="/dashboard/favorites" element={<FavoritesPage />} />
            <Route path="/dashboard/notifications" element={<NotificationsPage />} />
            <Route path="/dashboard/profile" element={<EditProfilePage />} />
            <Route path="/dashboard/listings/new" element={<NewListingChoicePage />} />
            <Route path="/dashboard/products/new" element={<ProductFormPage />} />
            <Route path="/dashboard/products/:id/edit" element={<ProductFormPage />} />
            <Route path="/dashboard/services/new" element={<ServiceFormPage />} />
            <Route path="/dashboard/services/:id/edit" element={<ServiceFormPage />} />
          </Route>
        </Route>

        {/* ── Admin panel ──────────────────────────────────── */}
        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminOverview />} />
            <Route path="/admin/users" element={<AdminUsersPage />} />
            <Route path="/admin/listings" element={<AdminListingsPage />} />
            <Route path="/admin/reports" element={<AdminReportsPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
