import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { PageSkeleton } from './components/ui/Feedback';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { NotificationProvider } from './context/NotificationContext';
import { PetPreferenceProvider } from './context/PetPreferenceContext';
import { ToastProvider } from './context/ToastContext';

const HomePage = lazy(() => import('./pages/HomePage'));
const AccessoriesPage = lazy(() => import('./pages/AccessoriesPage'));
const MedicinesPage = lazy(() => import('./pages/MedicinesPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const CombosPage = lazy(() => import('./pages/CombosPage'));
const ComboDetailPage = lazy(() => import('./pages/ComboDetailPage'));
const HealthGuidesPage = lazy(() => import('./pages/HealthGuidesPage'));
const DiseaseDetailPage = lazy(() => import('./pages/DiseaseDetailPage'));
const CatCareGuidePage = lazy(() => import('./pages/CatCareGuidePage'));
const HealthToolsPage = lazy(() => import('./pages/HealthToolsPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const LoginPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.LoginPage })));
const SignupPage = lazy(() => import('./pages/AuthPages').then((m) => ({ default: m.SignupPage })));
const ForgotPasswordPage = lazy(() =>
  import('./pages/AuthPages').then((m) => ({ default: m.ForgotPasswordPage }))
);

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <PetPreferenceProvider>
            <CartProvider>
              <NotificationProvider>
                <Layout>
                  <Suspense fallback={<PageSkeleton />}>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/accessories" element={<AccessoriesPage />} />
                      <Route path="/accessories/:slug" element={<ProductDetailPage />} />
                      <Route path="/medicines" element={<MedicinesPage />} />
                      <Route path="/medicines/:slug" element={<ProductDetailPage />} />
                      <Route path="/combos" element={<CombosPage />} />
                      <Route path="/combos/:slug" element={<ComboDetailPage />} />
                      <Route path="/guides" element={<HealthGuidesPage />} />
                      <Route path="/guides/diseases/:slug" element={<DiseaseDetailPage />} />
                      <Route path="/guides/cat-care" element={<CatCareGuidePage />} />
                      <Route path="/tools" element={<HealthToolsPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} />
                      <Route
                        path="/order-confirmation/:orderNumber"
                        element={<OrderConfirmationPage />}
                      />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/signup" element={<SignupPage />} />
                      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                      <Route path="/profile" element={<ProfilePage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </Suspense>
                </Layout>
              </NotificationProvider>
            </CartProvider>
          </PetPreferenceProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
