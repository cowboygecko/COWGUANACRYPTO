import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'wouter';

interface BreadcrumbItem {
  label: string;
  path?: string;
  icon?: React.ReactNode;
}

interface BreadcrumbNavigationProps {
  items: BreadcrumbItem[];
}

const BreadcrumbNavigation: React.FC<BreadcrumbNavigationProps> = ({ items }) => {
  return (
    <nav className="flex items-center space-x-2 text-sm mb-4 bg-gray-800/30 rounded-lg px-4 py-2 border border-gray-600/50">
      <Link href="/" className="flex items-center text-blue-400 hover:text-blue-300 transition-colors">
        <Home className="h-4 w-4" />
      </Link>
      
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <ChevronRight className="h-4 w-4 text-gray-500" />
          {item.path && index < items.length - 1 ? (
            <Link 
              href={item.path} 
              className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
            >
              {item.icon}
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-300 flex items-center gap-1">
              {item.icon}
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
};

export default BreadcrumbNavigation;