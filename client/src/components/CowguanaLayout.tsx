import React, { useState, ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { useMobile } from '@/hooks/use-mobile';
import FloatingHelpButton from '@/components/FloatingHelpButton';

interface CowguanaLayoutProps {
  children: ReactNode;
}

const CowguanaLayout: React.FC<CowguanaLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useMobile();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header toggleSidebar={toggleSidebar} />
      
      <div className="flex-grow flex flex-col md:flex-row">
        <Sidebar isOpen={sidebarOpen || !isMobile} closeSidebar={() => setSidebarOpen(false)} />
        
        <main className="flex-grow overflow-auto">
          <div className="container mx-auto px-6 py-4 max-w-7xl">
            {children}
          </div>
        </main>
      </div>
      
      <Footer />
      <FloatingHelpButton />
    </div>
  );
};

export default CowguanaLayout;
