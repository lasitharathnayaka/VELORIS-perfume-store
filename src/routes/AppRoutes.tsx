import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import HomePage from '@/pages/HomePage';
import CollectionsPage from '@/pages/CollectionsPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import QuizPage from '@/pages/QuizPage';
import CheckoutPage from '@/pages/CheckoutPage';
import PlaceholderPage from '@/pages/PlaceholderPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<CollectionsPage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/product/:slug" element={<ProductDetailPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route
          path="/journal"
          element={
            <PlaceholderPage
              eyebrow="VELORIS · Editorial"
              title="The Journal"
              description="Stories from our Grasse ateliers, rare harvest notes, and the art of haute parfumerie — coming soon."
            />
          }
        />
        <Route
          path="/account"
          element={
            <PlaceholderPage
              eyebrow="Private Client"
              title="Your Account"
              description="Access your saved fragrances, past orders, and bespoke scent consultations — coming soon."
            />
          }
        />
        <Route
          path="/atelier"
          element={
            <PlaceholderPage
              eyebrow="Paris & Grasse"
              title="The Atelier"
              description="Discover our heritage of cold maceration and rare botanical extraction — coming soon."
            />
          }
        />
        <Route
          path="/client-care"
          element={
            <PlaceholderPage
              eyebrow="Concierge"
              title="Client Care"
              description="Complimentary consultations, bespoke gifting, and order assistance — coming soon."
            />
          }
        />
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
