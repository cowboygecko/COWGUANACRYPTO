import React, { useState, useEffect, useRef } from 'react';

interface WeatherEffectsProps {
  weather?: 'sunny' | 'dusty' | 'stormy' | 'calm';
}

const WeatherEffects: React.FC<WeatherEffectsProps> = ({ weather = 'calm' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    opacity: number;
    type: 'dust' | 'rain' | 'star';
  }>>([]);

  const [currentWeather, setCurrentWeather] = useState(weather);

  useEffect(() => {
    // Change weather randomly every 30 seconds
    const weatherTimer = setInterval(() => {
      const weathers: Array<typeof currentWeather> = ['sunny', 'dusty', 'stormy', 'calm'];
      const newWeather = weathers[Math.floor(Math.random() * weathers.length)];
      setCurrentWeather(newWeather);
    }, 30000);

    return () => clearInterval(weatherTimer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const initParticles = () => {
      particlesRef.current = [];
      const particleCount = currentWeather === 'stormy' ? 150 : currentWeather === 'dusty' ? 100 : 50;
      
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 2,
          vy: currentWeather === 'stormy' ? Math.random() * 3 + 2 : Math.random() * 1 + 0.5,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.7 + 0.3,
          type: currentWeather === 'stormy' ? 'rain' : currentWeather === 'dusty' ? 'dust' : 'star'
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particlesRef.current.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Reset particles that go off screen
        if (particle.y > canvas.height) {
          particle.y = -10;
          particle.x = Math.random() * canvas.width;
        }
        if (particle.x > canvas.width) {
          particle.x = -10;
        }
        if (particle.x < -10) {
          particle.x = canvas.width + 10;
        }

        ctx.globalAlpha = particle.opacity;
        
        if (particle.type === 'rain') {
          ctx.strokeStyle = '#4FC3F7';
          ctx.lineWidth = particle.size;
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(particle.x - particle.vx * 5, particle.y - particle.vy * 5);
          ctx.stroke();
        } else if (particle.type === 'dust') {
          ctx.fillStyle = '#D2691E';
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#FFD700';
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    initParticles();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [currentWeather]);

  const getWeatherEmoji = () => {
    switch (currentWeather) {
      case 'sunny': return '☀️';
      case 'dusty': return '🌪️';
      case 'stormy': return '⛈️';
      default: return '🌤️';
    }
  };

  const getWeatherMessage = () => {
    switch (currentWeather) {
      case 'sunny': return 'Perfect trading weather in the west!';
      case 'dusty': return 'Dust storm brewing - stay sharp, cowboy!';
      case 'stormy': return 'Market storm approaching - batten down!';
      default: return 'Calm winds across the trading plains';
    }
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-10"
        style={{ mixBlendMode: 'overlay' }}
      />
      
      <div className="fixed top-20 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 border border-[#333333] z-20">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">{getWeatherEmoji()}</span>
          <div>
            <div className="text-sm font-bold text-[#00ffa3] capitalize">
              {currentWeather} Weather
            </div>
            <div className="text-xs text-gray-400">
              {getWeatherMessage()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WeatherEffects;