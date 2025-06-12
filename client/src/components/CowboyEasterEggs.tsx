import React, { useState, useEffect } from 'react';
import { useSoundEffects } from './SoundEffects';

const CowboyEasterEggs: React.FC = () => {
  const [konamiProgress, setKonamiProgress] = useState(0);
  const [showCowboy, setShowCowboy] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const { playGallop, playCoinSound } = useSoundEffects();

  // Cowboy-themed Konami code: up, up, down, down, left, right, left, right, c, g
  const cowboyCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyC', 'KeyG'];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === cowboyCode[konamiProgress]) {
        setKonamiProgress(prev => prev + 1);
        if (konamiProgress + 1 === cowboyCode.length) {
          activateCowboyMode();
          setKonamiProgress(0);
        }
      } else {
        setKonamiProgress(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiProgress]);

  const activateCowboyMode = () => {
    setShowCowboy(true);
    playGallop();
    
    // Add western filter to the page
    document.body.style.filter = 'sepia(0.3) contrast(1.2)';
    
    // Scatter golden coins across screen
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        createFloatingCoin();
        playCoinSound();
      }, i * 100);
    }

    // Reset after 10 seconds
    setTimeout(() => {
      setShowCowboy(false);
      document.body.style.filter = '';
    }, 10000);
  };

  const createFloatingCoin = () => {
    const coin = document.createElement('div');
    coin.innerHTML = '🪙';
    coin.style.position = 'fixed';
    coin.style.left = Math.random() * window.innerWidth + 'px';
    coin.style.top = '-50px';
    coin.style.fontSize = '2rem';
    coin.style.zIndex = '9999';
    coin.style.pointerEvents = 'none';
    coin.style.animation = 'fall 3s linear forwards';
    
    document.body.appendChild(coin);
    
    setTimeout(() => {
      coin.remove();
    }, 3000);
  };

  const handleLogoClick = () => {
    setClickCount(prev => prev + 1);
    
    if (clickCount + 1 >= 7) {
      // Secret achievement unlocked!
      const achievement = document.createElement('div');
      achievement.innerHTML = `
        <div style="
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: rgba(0, 0, 0, 0.9);
          color: #00ffa3;
          padding: 2rem;
          border-radius: 1rem;
          border: 2px solid #00ffa3;
          text-align: center;
          z-index: 10000;
          animation: bounce 0.5s ease-in-out;
        ">
          <h2>🤠 Secret Achievement Unlocked! 🦎</h2>
          <p>You found the hidden Cowguana spirit!</p>
          <p style="font-size: 0.8rem; margin-top: 1rem;">+100 Bonus Points</p>
        </div>
      `;
      
      document.body.appendChild(achievement);
      playCoinSound();
      
      setTimeout(() => {
        achievement.remove();
      }, 4000);
      
      setClickCount(0);
    }
  };

  // Mouse trail effect
  useEffect(() => {
    const mouseTrail: HTMLElement[] = [];
    
    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.95) { // 5% chance for trail
        const dust = document.createElement('div');
        dust.innerHTML = '💨';
        dust.style.position = 'fixed';
        dust.style.left = e.clientX + 'px';
        dust.style.top = e.clientY + 'px';
        dust.style.pointerEvents = 'none';
        dust.style.zIndex = '9998';
        dust.style.fontSize = '0.8rem';
        dust.style.animation = 'fadeOut 1s ease-out forwards';
        
        document.body.appendChild(dust);
        mouseTrail.push(dust);
        
        if (mouseTrail.length > 10) {
          const oldest = mouseTrail.shift();
          if (oldest) oldest.remove();
        }
        
        setTimeout(() => {
          dust.remove();
        }, 1000);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      mouseTrail.forEach(el => el.remove());
    };
  }, []);

  return (
    <>
      {showCowboy && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="text-8xl animate-bounce">
            🤠🦎
          </div>
        </div>
      )}
      
      {/* Invisible click target for logo interaction */}
      <div
        onClick={handleLogoClick}
        className="fixed top-4 left-4 w-16 h-16 cursor-pointer z-40"
        title="Click me multiple times for a surprise!"
      />
    </>
  );
};

export default CowboyEasterEggs;