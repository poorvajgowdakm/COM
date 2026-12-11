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

export default function App() {
  return (
    <AppProvider>
      <MainRouter />
    </AppProvider>
  );
}
