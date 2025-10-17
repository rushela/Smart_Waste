// React import is not required with the new JSX transform.
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';

// General application imports
// @ts-ignore - App is a JSX file
import { App } from './App';
import { Login as UserLogin } from './pages/Login';
import { Signup } from './pages/Signup';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminLayout } from './components/AdminLayout';
import { Dashboard as AdminDashboard } from './pages/Dashboard';
import { WasteReports } from './pages/WasteReports';
import { UserReports } from './pages/UserReports';
import { PaymentReports } from './pages/PaymentReports';
import { CustomReports } from './pages/CustomReports';

// Payment pages (JSX files) – using default imports to avoid TS resolver issues
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import PaymentDashboard from './payment/paymentDashboard.jsx';
// @ts-ignore
import PaymentCheckout from './payment/PaymentCheckout.jsx';
// @ts-ignore
import TransactionHistory from './payment/TransactionHistory.jsx';
// @ts-ignore
import PaymentStatus from './payment/PaymentStatus.jsx';

// Worker application imports – use actual folder structure under ./worker
// @ts-ignore
import WorkerLogin from './worker/Login';
// @ts-ignore
import WorkerDashboard from './worker/Dashboard';
// @ts-ignore
import ScanPage from './worker/ScanPage';
// @ts-ignore
import History from './worker/History';
// @ts-ignore
import ManualEntry from './worker/ManualEntry';
// @ts-ignore
import Summary from './worker/Summary';
import { AuthProvider as WorkerAuthProvider } from './worker/context/AuthContext';

/**
 * Combined application router. This single router definition serves both the
 * public-facing site (with sign up, login, payment and admin dashboards) and
 * the worker-facing pages (login, dashboard, scanning, history, manual entry
 * and summary). Worker routes have been namespaced under `/worker` to avoid
 * colliding with the public login route.
 */
export function AppRouter() {
  // Layout that scopes the worker Auth context only to /worker routes
  const WorkerLayout = () => (
    <WorkerAuthProvider>
      <Outlet />
    </WorkerAuthProvider>
  );

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public / user-facing routes */}
          <Route path="/" element={<App />} />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/signup" element={<Signup />} />
          {/* Payment routes */}
          <Route path="/payment" element={<PaymentDashboard />} />
          <Route path="/checkout" element={<PaymentCheckout />} />
          <Route path="/transactions" element={<TransactionHistory />} />
          <Route path="/payment/status/:id" element={<PaymentStatus />} />

          {/* Admin dashboard with protected routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={['admin', 'staff']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="waste-reports" element={<WasteReports />} />
            <Route path="user-reports" element={<UserReports />} />
            <Route path="payment-reports" element={<PaymentReports />} />
            <Route path="custom-reports" element={<CustomReports />} />
          </Route>

          {/* Worker routes – namespaced and wrapped with worker auth provider */}
          <Route path="/worker" element={<WorkerLayout />}>
            <Route index element={<Navigate to="login" replace />} />
            <Route path="login" element={<WorkerLogin />} />
            <Route path="dashboard" element={<WorkerDashboard />} />
            <Route path="scan" element={<ScanPage />} />
            <Route path="history" element={<History />} />
            <Route path="manual" element={<ManualEntry />} />
            <Route path="summary" element={<Summary />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}