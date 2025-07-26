import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PriceData {
  symbol: string;
  price: number;
  change24h: number;
}

const CryptoPriceFeed: React.FC = () => {
  const [prices, setPrices] = useState<Record<string, PriceData>>({
    XRP: { symbol: 'XRP', price: 0, change24h: 0 },
    SOL: { symbol: 'SOL', price: 0, change24h: 0 },
    USDT: { symbol: 'USDT', price: 0, change24h: 0 }
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCryptoPrices = async () => {
      try {
        const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=ripple,solana,tether&vs_currencies=usd&include_24hr_change=true");
        const data = await res.json();

        setPrices({
          XRP: {
            symbol: 'XRP',
            price: data.ripple?.usd || 0,
            change24h: data.ripple?.usd_24h_change || 0
          },
          SOL: {
            symbol: 'SOL',
            price: data.solana?.usd || 0,
            change24h: data.solana?.usd_24h_change || 0
          },
          USDT: {
            symbol: 'USDT',
            price: data.tether?.usd || 0,
            change24h: data.tether?.usd_24h_change || 0
          }
        });
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching crypto prices:", error);
        setIsLoading(false);
      }
    };

    // Initial fetch
    fetchCryptoPrices();
    
    // Auto-refresh every 10 seconds
    const interval = setInterval(fetchCryptoPrices, 10000);

    return () => clearInterval(interval);
  }, []);

  const formatPrice = (price: number, symbol: string) => {
    if (symbol === 'XRP') {
      return price.toFixed(4);
    } else if (symbol === 'SOL') {
      return price.toFixed(2);
    } else if (symbol === 'USDT') {
      return price.toFixed(2);
    }
    return price.toFixed(2);
  };

  const formatChange = (change: number) => {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(2)}%`;
  };

  return (
    <Card className="bg-[#111111] border-[#333333]">
      <CardHeader>
        <CardTitle className="text-[#00ffa3] text-center flex items-center justify-center gap-2">
          <span>📈</span>
          Demo Crypto Price Feed
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {Object.entries(prices).map(([symbol, data]) => (
            <div key={symbol} className="flex justify-between items-center p-3 bg-[#1a1a1a] rounded-lg border border-[#333333]">
              <div className="flex items-center gap-3">
                <div className="font-bold text-white text-lg">
                  {symbol}:
                </div>
              </div>
              <div className="text-right">
                {isLoading ? (
                  <div className="text-gray-400">Loading...</div>
                ) : (
                  <>
                    <div className="text-white font-bold text-lg">
                      ${formatPrice(data.price, symbol)} USD
                    </div>
                    <div className={`text-sm ${data.change24h >= 0 ? 'text-[#00ffa3]' : 'text-red-500'}`}>
                      {formatChange(data.change24h)}
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center text-xs text-gray-500">
          Updates every 10 seconds • Powered by CoinGecko
        </div>
      </CardContent>
    </Card>
  );
};

export default CryptoPriceFeed;