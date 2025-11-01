import React from 'react';
import { Page } from '../constants';

interface HeaderProps {
  setCurrentPage: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ setCurrentPage }) => {
  const navItems = [
    { page: Page.DASHBOARD, label: 'Dashboard', icon: 'fa-house' },
    { page: Page.EXERCISES, label: 'Exercises', icon: 'fa-dumbbell' },
    { page: Page.NUTRITION, label: 'Nutrition', icon: 'fa-carrot' },
    { page: Page.MY_ROUTINE, label: 'My Routine', icon: 'fa-clipboard-list' },
    { page: Page.GOALS, label: 'Goals', icon: 'fa-bullseye' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <i className="fas fa-seedling text-3xl text-green-500"></i>
            <span className="ml-2 text-2xl font-bold text-gray-800">FitGoal Pal</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className="text-gray-600 hover:text-green-600 font-medium transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-2">
         {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className="flex flex-col items-center text-gray-600 hover:text-green-600 w-16 text-center"
              >
                <i className={`fas ${item.icon} text-xl`}></i>
                <span className="text-xs mt-1">{item.label}</span>
              </button>
            ))}
      </nav>
    </header>
  );
};