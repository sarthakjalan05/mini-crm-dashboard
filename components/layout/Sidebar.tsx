
import React from 'react';
import { NavLink } from 'react-router-dom';
import { DashboardIcon, UsersIcon, XIcon, CrmIcon } from '../common/icons';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const navLinkClasses = "flex items-center px-4 py-2 mt-5 text-gray-400 rounded-md hover:bg-gray-700 hover:text-white transition-colors";
  const activeNavLinkClasses = "bg-primary text-white";

  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden transition-opacity ${
          sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setSidebarOpen(false)}
      ></div>
      <div
        className={`fixed inset-y-0 left-0 w-64 bg-dark-light z-40 transform lg:translate-x-0 lg:static lg:inset-0 transition-transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-center mt-8">
          <div className="flex items-center">
            <CrmIcon className="h-8 w-8 text-primary" />
            <span className="text-white text-2xl mx-2 font-semibold">MiniCRM</span>
          </div>
          <button className="lg:hidden absolute top-4 right-4" onClick={() => setSidebarOpen(false)}>
            <XIcon className="h-6 w-6 text-gray-400" />
          </button>
        </div>
        <nav className="mt-10 px-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <DashboardIcon className="h-6 w-6" />
            <span className="mx-4">Dashboard</span>
          </NavLink>
          <NavLink
            to="/customers"
            className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <UsersIcon className="h-6 w-6" />
            <span className="mx-4">Customers</span>
          </NavLink>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
