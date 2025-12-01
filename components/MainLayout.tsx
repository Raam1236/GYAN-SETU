
import React from 'react';
import BottomNav from './BottomNav';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="pb-20">
        {children}
      </main>
      <BottomNav />
    </div>
  );
};

export default MainLayout;
