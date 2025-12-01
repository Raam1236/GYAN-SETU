import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { AccountType } from '../types';
import CreatePostModal from './CreatePostModal';

// --- New Instagram-style Icons ---

const HomeIcon = ({ isActive }: { isActive: boolean }) => (
  <svg aria-label="Home" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
    {isActive ? (
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
    ) : (
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
    )}
    <path d={isActive 
        ? "M9.005 16.545a2.997 2.997 0 0 1 2.997-2.997A2.997 2.997 0 0 1 15 16.545V22h7V11.543L12 2 2 11.543V22h7.005Z" 
        : "M9.005 16.545a2.997 2.997 0 0 1 2.997-2.997h.002A2.997 2.997 0 0 1 15 16.545V22h7V11.543L12 2 2 11.543V22h7.005Z"} 
        fill={isActive ? 'currentColor' : 'none'} 
        stroke="currentColor" 
        strokeLinejoin="round" 
        strokeWidth="2">
    </path>
  </svg>
);


const SearchIcon = ({ isActive }: { isActive: boolean }) => (
    <svg aria-label="Search" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 10.5A8.5 8.5 0 1 1 10.5 2a8.5 8.5 0 0 1 8.5 8.5Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
        <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="16.511" x2="22" y1="16.511" y2="22"></line>
    </svg>
);

const PlusIcon = () => (
    <svg aria-label="Create post" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.5v15m7.5-7.5h-15" />
        <rect fill="none" height="20" rx="4" ry="4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="20" x="2" y="2"></rect>
    </svg>
);


const BottomNav: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);

  if (!user) return null;

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="flex justify-around items-center h-14 max-w-lg mx-auto">
          <NavLink
            to="/home"
            className="flex-1 flex justify-center items-center text-text-primary"
          >
            {({ isActive }) => <HomeIcon isActive={isActive} />}
          </NavLink>

          <NavLink
            to="/search"
            className="flex-1 flex justify-center items-center text-text-primary"
          >
             {({ isActive }) => <SearchIcon isActive={isActive} />}
          </NavLink>

          {user.accountType === AccountType.Guru && (
            <button
              onClick={() => setCreateModalOpen(true)}
              className="flex-1 flex justify-center items-center text-text-primary"
            >
              <PlusIcon />
            </button>
          )}
          
          <NavLink
            to={`/profile/${user.id}`}
            className="flex-1 flex justify-center items-center text-text-primary"
          >
             {({ isActive }) => (
                <div className={`w-7 h-7 rounded-full transition-all duration-200 ${isActive ? 'ring-2 ring-offset-2 ring-black' : ''}`}>
                    <img src={user.profilePicture} alt="Profile" className="w-full h-full rounded-full object-cover"/>
                </div>
             )}
          </NavLink>
        </div>
      </div>
      {user.accountType === AccountType.Guru && (
        <CreatePostModal isOpen={isCreateModalOpen} onClose={() => setCreateModalOpen(false)} />
      )}
    </>
  );
};

export default BottomNav;
