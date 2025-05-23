import React, { useEffect } from 'react';

const MintPage: React.FC = () => {
  useEffect(() => {
    // Redirect to the mint page
    window.location.href = '/public/mint.html';
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-lg text-white">Redirecting to NFT mint page...</p>
    </div>
  );
};

export default MintPage;