import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './auth/ProtectedRoute.jsx';
import LoginPage from './auth/LoginPage.jsx';
import SignupPage from './auth/SignupPage.jsx';
import BoardPage from './pages/BoardPage.jsx';
import { useSession } from './auth/SessionProvider.jsx';

// Login and signup are only for signed-out visitors; signed-in users go to the board.
function PublicOnly({ children }) {
  const { session, loading } = useSession();
  if (loading) return <p className="loading">Loading...</p>;
  if (session) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<PublicOnly><LoginPage /></PublicOnly>} />
      <Route path="/signup" element={<PublicOnly><SignupPage /></PublicOnly>} />
      <Route path="/" element={<ProtectedRoute><BoardPage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
