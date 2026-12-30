import { Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import PlatformPricingPage from './pages/PlatformPricingPage';
import AdminReviewPage from './pages/AdminReviewPage';

export function AdminRoutes() {
  return (
    <Routes>
      <Route index element={<AdminDashboard />} />
      <Route path="pricing" element={<PlatformPricingPage />} />
      <Route path="users" element={<AdminReviewPage />} />
      <Route path="verification" element={<AdminReviewPage />} />
      <Route path="reports" element={<AdminReviewPage />} />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
