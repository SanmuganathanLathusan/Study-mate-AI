import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Upload, 
  FileText, 
  HelpCircle, 
  TrendingUp, 
  Settings, 
  LogOut 
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app we'd clear tokens here
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Upload Notes', path: '/dashboard/upload', icon: Upload },
    { name: 'AI Summary', path: '/dashboard/summary', icon: FileText },
    { name: 'Quiz Generator', path: '/dashboard/quiz', icon: HelpCircle },
    { name: 'Progress Tracker', path: '/dashboard/progress', icon: TrendingUp },
  ];

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col pt-16 lg:pt-0">
      <div className="h-16 flex items-center px-6 border-b border-gray-100 hidden lg:flex">
        <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          StudyMate AI
        </span>
      </div>
      
      <div className="flex-1 py-6 flex flex-col gap-1 overflow-y-auto px-4">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-gray-100 flex flex-col gap-1">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 w-full text-left">
          <Settings className="w-5 h-5" />
          Settings
        </button>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium text-red-600 hover:bg-red-50 w-full text-left"
        >
          <LogOut className="w-5 h-5" />
          Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
