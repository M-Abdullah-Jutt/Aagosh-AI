import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Gamepad2, Radio, BookOpen, Home, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';

export const MobileBottomNav = () => {
  const { isAuthenticated } = useAuth();
  const { t, language } = useLanguage();
  const location = useLocation();
  const isUrdu = language === 'ur';

  // Hide bottom bar on admin routes
  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const authedTabs = [
    {
      to: '/dashboard',
      label: t('nav.dashboard'),
      icon: LayoutDashboard,
      activeColor: 'text-emerald-700',
      activeBg: 'bg-emerald-50',
    },
    {
      to: '/children',
      label: t('nav.children'),
      icon: Users,
      activeColor: 'text-emerald-700',
      activeBg: 'bg-emerald-50',
    },
    {
      to: '/practice',
      label: isUrdu ? 'مشق' : 'Practice',
      icon: Gamepad2,
      activeColor: 'text-orange-600',
      activeBg: 'bg-orange-50',
    },
    {
      to: '/live-parenting',
      label: isUrdu ? 'لائیو' : 'Live',
      icon: Radio,
      activeColor: 'text-emerald-700',
      activeBg: 'bg-emerald-50',
    },
    {
      to: '/health',
      label: isUrdu ? 'علم' : 'Guides',
      icon: BookOpen,
      activeColor: 'text-emerald-700',
      activeBg: 'bg-emerald-50',
    },
  ];

  const guestTabs = [
    {
      to: '/',
      label: t('nav.home'),
      icon: Home,
      activeColor: 'text-emerald-700',
      activeBg: 'bg-emerald-50',
      end: true,
    },
    {
      to: '/health',
      label: isUrdu ? 'علمی ذرائع' : 'Guides',
      icon: BookOpen,
      activeColor: 'text-emerald-700',
      activeBg: 'bg-emerald-50',
    },
    {
      to: '/login',
      label: t('nav.signIn'),
      icon: LogIn,
      activeColor: 'text-brand-700',
      activeBg: 'bg-brand-50',
    },
    {
      to: '/register',
      label: t('nav.register'),
      icon: UserPlus,
      activeColor: 'text-brand-700',
      activeBg: 'bg-brand-50',
    },
  ];

  const tabs = isAuthenticated ? authedTabs : guestTabs;

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-stone-200/80 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] safe-bottom"
    >
      <div
        className={`grid ${isAuthenticated ? 'grid-cols-5' : 'grid-cols-4'} max-w-lg mx-auto px-1 py-1`}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center min-h-[52px] py-1 px-1 rounded-xl transition-all select-none ${
                  isActive
                    ? `${tab.activeColor} font-semibold`
                    : 'text-stone-500 hover:text-slate-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`w-10 h-7 rounded-full flex items-center justify-center transition-colors ${
                      isActive ? tab.activeBg : 'bg-transparent'
                    }`}
                  >
                    <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.4 : 1.9} />
                  </div>
                  <span className="text-[10px] leading-tight mt-0.5 truncate max-w-full px-0.5">
                    {tab.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomNav;
