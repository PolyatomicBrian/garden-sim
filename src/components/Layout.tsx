import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, TreePine, BookOpen } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/garden', label: 'Garden', icon: TreePine },
    { path: '/plants', label: 'Plant Library', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-plant-50 to-earth-50">
      <nav className="bg-white border-b border-earth-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-plant-700">🌱 Garden Simulator</span>
            </div>
            
            <div className="flex space-x-8">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`inline-flex items-center px-1 pt-1 text-sm font-medium transition-colors duration-200 ${
                    location.pathname === path
                      ? 'text-plant-600 border-b-2 border-plant-600'
                      : 'text-earth-600 hover:text-plant-600'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}