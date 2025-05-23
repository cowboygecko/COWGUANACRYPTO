import React from 'react';
import PhantomWallet from '@/components/PhantomWallet';
import { Card, CardContent } from '@/components/ui/card';

const Wallet: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="bg-card border border-border rounded-xl">
        <CardContent className="p-5">
          <PhantomWallet />
        </CardContent>
      </Card>
    </div>
  );
};

export default Wallet;