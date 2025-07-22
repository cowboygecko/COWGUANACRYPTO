import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const MovieTrailerTimer: React.FC = () => {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Set trailer release date to 1 month from now
  const trailerReleaseDate = new Date();
  trailerReleaseDate.setMonth(trailerReleaseDate.getMonth() + 1);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const releaseTime = trailerReleaseDate.getTime();
      const difference = releaseTime - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeRemaining({ days, hours, minutes, seconds });
      } else {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-[#00ffa3] border-2 shadow-lg hover:shadow-[0_0_20px_rgba(0,255,163,0.3)] transition-all duration-300">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl font-bold text-[#00ffa3] mb-2">
          🎬 COWGUANA: THE MOVIE 🤠
        </CardTitle>
        <p className="text-gray-300 text-sm">
          The wild west meets crypto chaos in the biggest blockbuster of the year!
        </p>
      </CardHeader>
      <CardContent className="text-center">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white mb-2">
            🎥 Trailer Drops In:
          </h3>
          <div className="grid grid-cols-4 gap-2 max-w-md mx-auto">
            <div className="bg-[#00ffa3] text-black rounded-lg p-3">
              <div className="text-2xl font-bold">{timeRemaining.days}</div>
              <div className="text-xs font-medium">DAYS</div>
            </div>
            <div className="bg-[#00ffa3] text-black rounded-lg p-3">
              <div className="text-2xl font-bold">{timeRemaining.hours}</div>
              <div className="text-xs font-medium">HOURS</div>
            </div>
            <div className="bg-[#00ffa3] text-black rounded-lg p-3">
              <div className="text-2xl font-bold">{timeRemaining.minutes}</div>
              <div className="text-xs font-medium">MINS</div>
            </div>
            <div className="bg-[#00ffa3] text-black rounded-lg p-3">
              <div className="text-2xl font-bold">{timeRemaining.seconds}</div>
              <div className="text-xs font-medium">SECS</div>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-center space-x-2 text-yellow-400">
            <span>⭐</span>
            <span className="text-sm font-medium">Starring: The Cowguana Gang</span>
            <span>⭐</span>
          </div>
          <div className="text-xs text-gray-400">
            "From trading floors to showdowns at high noon"
          </div>
          <div className="text-xs text-[#00ffa3] font-semibold">
            Coming Soon to Theaters Worldwide
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-[#333333]">
          <div className="text-xs text-gray-400">
            Release Date: {trailerReleaseDate.toLocaleDateString('en-US', { 
              month: 'long', 
              day: 'numeric', 
              year: 'numeric' 
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MovieTrailerTimer;