import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LandingPage from './components/LandingPage';
import AuthModal from './components/AuthModal';
import StudentPortal from './components/StudentPortal';
import VolunteerPortal from './components/VolunteerPortal';
import AdminPortal from './components/AdminPortal';

function MainRouter() {
  const { currentUser, logout, toast } = useApp();
  const [authOpen, setAuthOpen] = useState(false);
  const [authRole, setAuthRole] = useState('student');

  useEffect(() => {
    if (currentUser && window.location.hash !== '#portal') {
      window.history.pushState({ portal: currentUser.role }, '', '#portal');
    }
  }, [currentUser]);

  useEffect(() => {
    const onPopState = () => {
      if (window.location.hash !== '#portal' && currentUser) {
        logout();
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [currentUser, logout]);

  const handleOpenAuth = (role = 'student') => {
    setAuthRole(role);
    setAuthOpen(true);
  };

  return (
    <>
      {!currentUser && <LandingPage onOpenAuth={handleOpenAuth} />}
      {currentUser?.role === 'student' && <StudentPortal />}
      {currentUser?.role === 'volunteer' && <VolunteerPortal />}
      {currentUser?.role === 'admin' && <AdminPortal />}

      <AuthModal
        isOpen={authOpen}
        initialRole={authRole}
        onClose={() => setAuthOpen(false)}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl bg-slate-900 text-white text-sm font-medium shadow-xl">
          {toast.message}
        </div>
      )}
    </>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('SkillQuest UI Error:', error, info);
  }

  handleRecover = () => {
    try {
      localStorage.removeItem('skillquest_session_token');
      localStorage.removeItem('skillquest_session_v2');
    } catch {
      // ignore storage errors
    }
    this.setState({ hasError: false, error: null });
    window.location.hash = '';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-6 text-center space-y-4 border border-slate-200">
            <h1 className="text-xl font-bold text-slate-900">Something went wrong</h1>
            <p className="text-sm text-slate-600">
              We encountered an unexpected error. Your progress on the server is safe.
            </p>
            <button
              onClick={this.handleRecover}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
            >
              Return to Login
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <MainRouter />
      </AppProvider>
    </ErrorBoundary>
  );
}
