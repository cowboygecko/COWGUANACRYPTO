import React from 'react';
import { PROFIT_WALLET } from '@/lib/constants';
import { formatTokenAddress } from '@/lib/utils';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary bg-opacity-30 text-neutral p-4 border-t border-primary">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="h-8 w-8 bg-secondary rounded-full flex items-center justify-center text-primary">
              <i className="fas fa-hat-cowboy text-sm"></i>
            </div>
            <span className="ml-2 font-western text-secondary text-lg">Cowguana</span>
          </div>
          
          <div className="flex space-x-4 mb-4 md:mb-0">
            <a href="#" className="text-neutral hover:text-secondary">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="text-neutral hover:text-secondary">
              <i className="fab fa-telegram"></i>
            </a>
            <a href="#" className="text-neutral hover:text-secondary">
              <i className="fab fa-discord"></i>
            </a>
            <a href="#" className="text-neutral hover:text-secondary">
              <i className="fab fa-medium"></i>
            </a>
          </div>
          
          <div className="text-sm text-neutral opacity-70">
            💰 All trading profits go to community wallet: {formatTokenAddress(PROFIT_WALLET)}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
