import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import UserTour from '../components/UserTour';
import MobileBottomNav from '../components/MobileBottomNav';
import { initMobileBridge } from '../utils/mobileBridge';

export const MainLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = location.pathname.startsWith('/admin');

  useEffect(() => {
    let cleanup = () => {};
    initMobileBridge(() => navigate(-1)).then((fn) => {
      cleanup = fn;
    });
    return () => cleanup();
  }, [navigate]);

  if (isAdmin) {
    return <div className="min-h-screen w-full safe-top safe-bottom">{children}</div>;
  }
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDE7] overflow-x-clip">
      {/* Navbar gets safe-area-inset-top via safe-top on the header itself */}
      <Navbar />
      <main className="flex-grow max-w-6xl w-full mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-8 pb-24 md:pb-12">
        {children}
      </main>
      <Footer />
      <MobileBottomNav />
      <UserTour />
    </div>
  );
};

export default MainLayout;
