import React from 'react';
import { Link, useLocation } from 'wouter';
import { useTrading } from '@/contexts/TradingContext';
import TokenList from './TokenList';
import RanchStats from './RanchStats';
import { NAV_ITEMS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  isOpen: boolean;
  closeSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, closeSidebar }) => {
  const [location] = useLocation();

  if (!isOpen) {
    return null;
  }

  return (
    <aside className="w-full md:w-64 bg-gradient-to-b from-gray-900 via-red-950 to-gray-900 border-r-4 border-amber-600 p-4 md:flex flex-col fixed md:relative z-50 h-screen md:h-auto overflow-auto shadow-2xl">
      {/* Close button for mobile */}
      <div className="flex justify-end md:hidden mb-2">
        <Button variant="ghost" size="icon" onClick={closeSidebar} className="text-neutral">
          <i className="fas fa-times"></i>
        </Button>
      </div>
      
      <nav className="mb-6">
        <h2 className="font-western text-amber-200 text-2xl mb-4 font-black">OUTLAW HIDEOUT</h2>
        <ul className="space-y-2">
          {NAV_ITEMS.map((item) => (
            <li key={item.name}>
              {item.path.startsWith('/#') ? (
                <button
                  onClick={() => {
                    const elementId = item.path.substring(2); // Remove '/#'
                    const element = document.getElementById(elementId);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                    closeSidebar();
                  }}
                  className="nav-item w-full text-left"
                >
                  <i className={`fas fa-${item.icon} w-6`}></i>
                  <span>{item.name}</span>
                </button>
              ) : (
                <Link 
                  href={item.path} 
                  onClick={closeSidebar}
                  className={cn(
                    location === item.path ? 'nav-item-active' : 'nav-item'
                  )}
                >
                  <i className={`fas fa-${item.icon} w-6`}></i>
                  <span>{item.name}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      
      {/* Token List */}
      <TokenList onTokenSelect={closeSidebar} />
      
      {/* Ranch Stats */}
      <div className="mt-auto">
        <RanchStats />
      </div>
    </aside>
  );
};

export default Sidebar;
