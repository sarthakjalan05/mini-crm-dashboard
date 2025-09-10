
import React from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import { MenuIcon, LogoutIcon } from '../common/icons';

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setSidebarOpen }) => {
  const { user, logout } = useAppContext();

  return (
    <header className="bg-white dark:bg-dark-light shadow-md p-4 flex justify-between items-center z-20">
      <div className="flex items-center">
        <button
          onClick={() => setSidebarOpen(true)}
          className="text-gray-500 focus:outline-none lg:hidden"
        >
          <MenuIcon className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-semibold text-gray-800 dark:text-white ml-2">
          Welcome, {user?.name || 'User'}
        </h1>
      </div>
      <button
        onClick={logout}
        className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors"
      >
        <LogoutIcon className="h-5 w-5 mr-2" />
        <span>Logout</span>
      </button>
    </header>
  );
};

export default Header;
