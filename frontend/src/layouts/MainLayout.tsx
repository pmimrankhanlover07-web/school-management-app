import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Menu, X, Moon, Sun, LogOut, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const MainLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    ...(user?.role === 'admin' || user?.role === 'teacher'
      ? [
          { path: '/students', label: 'Students', icon: '👨‍🎓' },
          { path: '/teachers', label: 'Teachers', icon: '👨‍🏫' },
          { path: '/classes', label: 'Classes', icon: '📚' },
        ]
      : []),
    ...(user?.role === 'teacher' || user?.role === 'admin'
      ? [{ path: '/attendance', label: 'Attendance', icon: '✅' }]
      : []),
    ...(user?.role === 'finance' || user?.role === 'admin'
      ? [{ path: '/fees', label: 'Fees', icon: '💰' }]
      : []),
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-900">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-slate-900 dark:bg-slate-950 text-white transition-all duration-300 flex flex-col shadow-lg`}
      >
        {/* Logo */}
        <div className="p-6 flex items-center justify-between border-b border-slate-800">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <BookOpen size={24} />
              <h1 className="text-xl font-bold">SchoolMS</h1>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hover:bg-slate-800 p-1 rounded transition"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center space-x-4 p-3 hover:bg-slate-800 rounded-lg transition duration-200"
            >
              <span className="text-xl">{item.icon}</span>
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-800 p-4 space-y-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-full flex items-center space-x-4 p-3 hover:bg-slate-800 rounded-lg transition duration-200"
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            {sidebarOpen && <span className="text-sm font-medium">{darkMode ? 'Light' : 'Dark'}</span>}
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-4 p-3 hover:bg-red-900 rounded-lg transition duration-200"
          >
            <LogOut size={20} />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-6 py-4 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Welcome back</p>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{user?.name}</h2>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600 dark:text-gray-400">Role</p>
            <p className="font-semibold text-gray-900 dark:text-white capitalize">{user?.role}</p>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
