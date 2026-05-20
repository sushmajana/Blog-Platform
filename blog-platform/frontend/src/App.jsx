// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar       from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';

import Home        from './pages/Home';
import Login       from './pages/Login';
import Register    from './pages/Register';
import Dashboard   from './pages/Dashboard';
import CreatePost  from './pages/CreatePost';
import EditPost    from './pages/EditPost';
import PostDetail  from './pages/PostDetail';
import Profile     from './pages/Profile';
import NotFound    from './pages/NotFound';

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Redirect if already logged in
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

export default function App() {
  const { loading } = useAuth();
  if (loading) return <LoadingScreen />;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public */}
          <Route path="/"          element={<Home />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/profile/:userId" element={<Profile />} />

          {/* Auth pages */}
          <Route path="/login"    element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

          {/* Protected */}
          <Route path="/dashboard"   element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/create"      element={<ProtectedRoute><CreatePost /></ProtectedRoute>} />
          <Route path="/edit/:id"    element={<ProtectedRoute><EditPost /></ProtectedRoute>} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-t border-ink-700 py-8 text-center text-ink-300 text-sm">
        <p>© {new Date().getFullYear()} <span className="font-display text-amber-400">Inkwell</span> · Built with MERN Stack</p>
      </footer>
    </div>
  );
}
