import React from 'react';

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
          
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a href="https://x.com/cowboygecko" target="_blank" rel="noopener noreferrer" className="text-neutral hover:text-secondary transition-colors flex items-center gap-2" title="Follow @cowboygecko on X">
              <i className="fab fa-x-twitter"></i>
              <span className="text-sm">@cowboygecko</span>
            </a>
            <a href="https://discord.gg/zJ7caaP5" target="_blank" rel="noopener noreferrer" className="text-neutral hover:text-secondary transition-colors flex items-center gap-2" title="Join our Discord">
              <i className="fab fa-discord"></i>
              <span className="text-sm">Discord</span>
            </a>
          </div>
          
          <div className="text-sm text-neutral opacity-70 text-center md:text-right">
            <div>🤠 Welcome to the Wild West of Crypto Trading</div>
            <div className="mt-1 text-xs">
              Questions? Contact <strong>@cowboygecko</strong> or join our Discord
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
