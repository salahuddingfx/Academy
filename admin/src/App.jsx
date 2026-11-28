import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import OverviewPage from './pages/OverviewPage';
import UsersPage from './pages/UsersPage';
import SubmissionsPage from './pages/SubmissionsPage';
import ModerationPage from './pages/ModerationPage';

function StaffRoute({ roles, children }) {
  const { currentUser, checking } = useAuth();
  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-stone-500">
        Loading session...
      </div>
    );
  }
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (roles && !roles.includes(currentUser.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <StaffRoute roles={['admin', 'instructor', 'moderator']}>
              <OverviewPage />
            </StaffRoute>
          }
        />
        <Route
          path="/users"
          element={
            <StaffRoute roles={['admin']}>
              <UsersPage />
            </StaffRoute>
          }
        />
        <Route
          path="/submissions"
          element={
            <StaffRoute roles={['admin', 'instructor']}>
              <SubmissionsPage />
            </StaffRoute>
          }
        />
        <Route
          path="/moderation"
          element={
            <StaffRoute roles={['admin', 'moderator']}>
              <ModerationPage />
            </StaffRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
