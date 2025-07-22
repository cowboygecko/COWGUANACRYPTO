import React from 'react';
import MovieTrailerTimer from '@/components/MovieTrailerTimer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Movie: React.FC = () => {
  return (
    <div className="p-4 md:p-6 bg-dark min-h-screen">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-[#00ffa3] mb-4">
            🎬 COWGUANA: THE MOVIE 🤠
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            From the wild crypto frontier to the silver screen - witness the epic tale of the Cowguana gang as they navigate the treacherous world of digital gold rushes and blockchain showdowns.
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <MovieTrailerTimer />
          </div>
        </div>

        {/* Movie Details Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Plot Synopsis */}
          <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-[#333333]">
            <CardHeader>
              <CardTitle className="text-[#00ffa3] flex items-center">
                📖 Plot Synopsis
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-3">
              <p>
                When a mysterious new cryptocurrency emerges in the digital frontier, the Cowguana gang must band together to protect their trading territory from ruthless crypto bandits.
              </p>
              <p>
                As market volatility reaches dangerous levels, our heroes face their greatest challenge yet - a high-stakes showdown that will determine the future of decentralized trading forever.
              </p>
            </CardContent>
          </Card>

          {/* Cast & Crew */}
          <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-[#333333]">
            <CardHeader>
              <CardTitle className="text-[#00ffa3] flex items-center">
                🌟 Cast & Crew
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-2">
              <div><strong>Sheriff Cowguana:</strong> Lead Trader</div>
              <div><strong>Deputy Iguana:</strong> Risk Manager</div>
              <div><strong>Outlaw Bitcoin:</strong> The Antagonist</div>
              <div><strong>Saloon Keeper SOL:</strong> Market Maker</div>
              <div className="pt-2 border-t border-[#333333]">
                <strong>Director:</strong> Crypto Spielberg<br />
                <strong>Producer:</strong> Blockchain Studios
              </div>
            </CardContent>
          </Card>

          {/* Production Details */}
          <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-[#333333]">
            <CardHeader>
              <CardTitle className="text-[#00ffa3] flex items-center">
                🎥 Production Info
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300 space-y-2">
              <div><strong>Genre:</strong> Western/Sci-Fi/Comedy</div>
              <div><strong>Runtime:</strong> 127 minutes</div>
              <div><strong>Rating:</strong> PG-13</div>
              <div><strong>Budget:</strong> 50M SOL</div>
              <div><strong>Studio:</strong> Cowguana Entertainment</div>
              <div><strong>Format:</strong> IMAX, 4DX Available</div>
            </CardContent>
          </Card>

        </div>

        {/* Behind the Scenes */}
        <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-[#333333]">
          <CardHeader>
            <CardTitle className="text-[#00ffa3] text-center text-2xl">
              🎬 Behind the Scenes
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-300">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[#00ffa3]">Production Highlights</h3>
                <ul className="space-y-2">
                  <li>• Filmed on location in the Nevada crypto mining desert</li>
                  <li>• First movie to accept cryptocurrency at box office</li>
                  <li>• Real blockchain transactions integrated into action scenes</li>
                  <li>• NFT collectibles for every ticket purchase</li>
                  <li>• Revolutionary "Smart Contract" storytelling technology</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[#00ffa3]">Fun Facts</h3>
                <ul className="space-y-2">
                  <li>• 147 real trading screens used during filming</li>
                  <li>• Cast trained with actual crypto traders</li>
                  <li>• Soundtrack features "Crypto Country" music genre</li>
                  <li>• World's first movie funded entirely by DeFi</li>
                  <li>• Director previously worked as a Bitcoin miner</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-[#00ffa3] to-[#00cc88] text-black">
          <CardContent className="text-center py-8">
            <h3 className="text-2xl font-bold mb-4">Stay Updated!</h3>
            <p className="text-lg mb-4">
              Be the first to know when the trailer drops and get exclusive behind-the-scenes content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="text-sm">
                Follow @CowguanaMovie on all social platforms
              </div>
              <div className="text-sm font-semibold">
                #CowguanaMovie #CryptoWestern
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default Movie;