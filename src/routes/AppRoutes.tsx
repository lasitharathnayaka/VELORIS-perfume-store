import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import HomePage from '@/pages/HomePage';
import ShopPage from '@/pages/ShopPage';
import CollectionsPage from '@/pages/CollectionsPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import QuizPage from '@/pages/QuizPage';
import JournalPage from '@/pages/JournalPage';
import SupportPage from '@/pages/SupportPage';
import AccountPage from '@/pages/AccountPage';
import AuthPage from '@/pages/AuthPage';
import AdminDashboardPage from '@/pages/AdminDashboardPage';
import CheckoutPage from '@/pages/CheckoutPage';
import PlaceholderPage from '@/pages/PlaceholderPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/product/:slug" element={<ProductDetailPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/login" element={<AuthPage initialMode="login" />} />
        <Route path="/signup" element={<AuthPage initialMode="signup" />} />
        <Route path="/account" element={<AccountPage />} />
        <Route
          path="/atelier"
          element={
            <PlaceholderPage
              eyebrow="Colombo · Sri Lanka"
              title="Our Studio"
              description="Discover how we blend small-batch perfumes in Colombo using fine Ceylon spices and botanicals — coming soon."
            />
          }
        />
        <Route path="/client-care" element={<SupportPage />} />
        <Route
          path="/privacy"
          element={
            <PlaceholderPage
              eyebrow="VELORIS"
              title="Privacy Policy"
              description="Your personal preferences and client records are handled with complete discretion."
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
