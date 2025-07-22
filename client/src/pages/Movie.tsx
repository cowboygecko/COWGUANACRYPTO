import React from 'react';
import MovieTrailerTimer from '@/components/MovieTrailerTimer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Movie: React.FC = () => {
  return (
    <div className="p-4 md:p-8 bg-dark min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <section className="text-center py-12 mb-16 border-b border-[#333333]">
          <h1 className="text-5xl md:text-7xl font-bold text-[#00ffa3] mb-6">
            🎬 COWGUANA: THE MOVIE 🤠
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            From the wild crypto frontier to the silver screen - witness the epic tale of the Cowguana gang as they navigate the treacherous world of digital gold rushes and blockchain showdowns.
          </p>
        </section>

        {/* Countdown Timer Section */}
        <section className="py-12 mb-16">
          <div className="flex justify-center">
            <div className="w-full max-w-3xl">
              <MovieTrailerTimer />
            </div>
          </div>
        </section>

        {/* Movie Details Section */}
        <section className="py-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#00ffa3] mb-4">Movie Details</h2>
            <p className="text-lg text-gray-400">Everything you need to know about the upcoming blockbuster</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Plot Synopsis */}
            <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-[#333333] h-full">
              <CardHeader>
                <CardTitle className="text-[#00ffa3] flex items-center text-xl">
                  📖 Plot Synopsis
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300 space-y-4 leading-relaxed">
                <p>
                  When a mysterious new cryptocurrency emerges in the digital frontier, the Cowguana gang must band together to protect their trading territory from ruthless crypto bandits.
                </p>
                <p>
                  As market volatility reaches dangerous levels, our heroes face their greatest challenge yet - a high-stakes showdown that will determine the future of decentralized trading forever.
                </p>
              </CardContent>
            </Card>

            {/* Cast & Crew */}
            <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-[#333333] h-full">
              <CardHeader>
                <CardTitle className="text-[#00ffa3] flex items-center text-xl">
                  🌟 Cast & Crew
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300 space-y-3">
                <div><strong>Sheriff Cowguana:</strong> Lead Trader</div>
                <div><strong>Deputy Iguana:</strong> Risk Manager</div>
                <div><strong>Outlaw Bitcoin:</strong> The Antagonist</div>
                <div><strong>Saloon Keeper SOL:</strong> Market Maker</div>
                <div className="pt-4 mt-4 border-t border-[#333333]">
                  <strong>Director:</strong> Crypto Spielberg<br />
                  <strong>Producer:</strong> Blockchain Studios
                </div>
              </CardContent>
            </Card>

            {/* Production Details */}
            <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-[#333333] h-full">
              <CardHeader>
                <CardTitle className="text-[#00ffa3] flex items-center text-xl">
                  🎥 Production Info
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300 space-y-3">
                <div><strong>Genre:</strong> Western/Sci-Fi/Comedy</div>
                <div><strong>Runtime:</strong> 127 minutes</div>
                <div><strong>Rating:</strong> PG-13</div>
                <div><strong>Budget:</strong> 50M SOL</div>
                <div><strong>Studio:</strong> Cowguana Entertainment</div>
                <div><strong>Format:</strong> IMAX, 4DX Available</div>
              </CardContent>
            </Card>

          </div>
        </section>

        {/* Behind the Scenes Section */}
        <section className="py-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#00ffa3] mb-4">Behind the Scenes</h2>
            <p className="text-lg text-gray-400">Exclusive production insights and fun facts</p>
          </div>
          
          <Card className="bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-[#333333]">
            <CardContent className="text-gray-300 p-8">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-[#00ffa3] mb-6">Production Highlights</h3>
                  <ul className="space-y-4 text-lg leading-relaxed">
                    <li>• Filmed on location in the Nevada crypto mining desert</li>
                    <li>• First movie to accept cryptocurrency at box office</li>
                    <li>• Real blockchain transactions integrated into action scenes</li>
                    <li>• NFT collectibles for every ticket purchase</li>
                    <li>• Revolutionary "Smart Contract" storytelling technology</li>
                  </ul>
                </div>
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-[#00ffa3] mb-6">Fun Facts</h3>
                  <ul className="space-y-4 text-lg leading-relaxed">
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
        </section>

        {/* Call to Action Section */}
        <section className="py-12">
          <Card className="bg-gradient-to-r from-[#00ffa3] to-[#00cc88] text-black">
            <CardContent className="text-center py-12 px-8">
              <h3 className="text-3xl font-bold mb-6">Stay Updated!</h3>
              <p className="text-xl mb-8 max-w-2xl mx-auto">
                Be the first to know when the trailer drops and get exclusive behind-the-scenes content.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-lg">
                <div className="font-semibold">
                  Follow @CowguanaMovie on all social platforms
                </div>
                <div className="font-bold">
                  #CowguanaMovie #CryptoWestern
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

      </div>
    </div>
  );
};

export default Movie;