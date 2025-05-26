import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CowguanaGallery: React.FC = () => {
  const artworks = [
    {
      id: 1,
      src: "/attached_assets/IMG_8607.png",
      title: "Classic Cowguana Duo",
      description: "The original partnership - lizard and cowboy ready for adventure"
    },
    {
      id: 2,
      src: "/attached_assets/IMG_8671.png", 
      title: "Neon Nights",
      description: "Cyberpunk cowboy meets futuristic iguana in the digital saloon"
    }
  ];

  const [currentIndex, setCurrentIndex] = React.useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % artworks.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + artworks.length) % artworks.length);
  };

  return (
    <div className="bg-[#111111] rounded-xl p-6 border border-[#222222]">
      <h3 className="text-lg font-bold mb-4 text-center">🎨 Cowguana Art Gallery</h3>
      
      <div className="relative">
        <div className="aspect-square rounded-lg overflow-hidden border-2 border-[#00ffa3]/30">
          <img 
            src={artworks[currentIndex].src}
            alt={artworks[currentIndex].title}
            className="w-full h-full object-cover transition-opacity duration-300"
          />
        </div>
        
        {artworks.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <button 
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
      
      <div className="mt-4 text-center">
        <h4 className="font-bold text-[#00ffa3]">{artworks[currentIndex].title}</h4>
        <p className="text-sm text-gray-400 mt-1">{artworks[currentIndex].description}</p>
        
        {artworks.length > 1 && (
          <div className="flex justify-center space-x-2 mt-3">
            {artworks.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-[#00ffa3]' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CowguanaGallery;