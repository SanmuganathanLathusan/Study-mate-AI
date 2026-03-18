import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, BrainCircuit } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-2">
            <BrainCircuit className="h-8 w-8 text-indigo-600" />
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              StudyMate AI
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `text-gray-600 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg ${
                  isActive ? 'text-indigo-600 bg-indigo-50' : ''
                }`
              }
            >
              Home
            </NavLink>
            <a 
              href="#features" 
              className="text-gray-600 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-gray-100"
            >
              Features
            </a>
            <a 
              href="#pricing" 
              className="text-gray-600 hover:text-indigo-600 font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-gray-100"
            >
              Pricing
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <NavLink
              to="/login"
              className="text-gray-700 hover:text-indigo-600 font-medium px-4 py-2 rounded-lg transition-all duration-200"
            >
              Log in
            </NavLink>
            <NavLink
              to="/register"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-md shadow-indigo-200/50"
            >
              Get Started
            </NavLink>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-indigo-600 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col gap-2">
            <NavLink 
              to="/" 
              className={({ isActive }) =>
                `block px-4 py-2.5 text-base font-medium rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'text-indigo-600 bg-indigo-50' 
                    : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-100'
                }`
              }
            >
              Home
            </NavLink>
            <a 
              href="#features" 
              className="block px-4 py-2.5 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              Features
            </a>
            <NavLink 
              to="/login" 
              className="block px-4 py-2.5 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              Log in
            </NavLink>
            <NavLink 
              to="/register" 
              className="block px-4 py-2.5 text-base font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg transition-all duration-200"
            >
              Get Started
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
