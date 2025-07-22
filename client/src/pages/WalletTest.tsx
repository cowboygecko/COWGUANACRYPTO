import SimpleWalletConnect from "@/components/SimpleWalletConnect";

export default function WalletTest() {
  const handleWalletSuccess = (user: any) => {
    console.log('Wallet connected successfully:', user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center p-4">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-amber-900">🤠 Cowguana Wallet Test</h1>
        <p className="text-amber-800 text-lg">Test wallet connections with referral tracking</p>
        
        <SimpleWalletConnect onSuccess={handleWalletSuccess} />
        
        <div className="text-sm text-amber-700">
          <p>Try adding ?ref=cowg-123456 to the URL to test referrals</p>
        </div>
      </div>
    </div>
  );
}