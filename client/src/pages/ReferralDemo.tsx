import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ReferralSystem from "@/components/ReferralSystem";

export default function ReferralDemo() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Cowguana Referral System</h1>
        <p className="text-lg text-muted-foreground">
          Complete referral program with wallet-based authentication
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>🎯 System Features</CardTitle>
          <CardDescription>Western-themed crypto trading platform with comprehensive referral tracking</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3">✅ Implemented Features</h3>
              <ul className="space-y-2 text-sm">
                <li>• <strong>Referral Code Generation:</strong> "cowg-" + last 6 chars of wallet</li>
                <li>• <strong>Multi-Wallet Support:</strong> Phantom, MetaMask, XUMM integration</li>
                <li>• <strong>Database Integration:</strong> PostgreSQL with referral tracking</li>
                <li>• <strong>Real-time Validation:</strong> API endpoints for code verification</li>
                <li>• <strong>Earnings Tracking:</strong> Commission and referral statistics</li>
                <li>• <strong>Auto-Attribution:</strong> New users linked to referrers automatically</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">🔧 API Endpoints</h3>
              <ul className="space-y-2 text-sm font-mono">
                <li>• <code>POST /api/users/wallet-auth</code> - Signup with referral</li>
                <li>• <code>GET /api/referral/stats</code> - User's referral dashboard</li>
                <li>• <code>GET /api/referral/validate/:code</code> - Code validation</li>
                <li>• <code>POST /api/referral/generate</code> - Generate new codes</li>
                <li>• <code>GET /api/get-user/:wallet</code> - User lookup with referrals</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <ReferralSystem />

      <Card>
        <CardHeader>
          <CardTitle>🧪 Testing Examples</CardTitle>
          <CardDescription>Try these examples to see the referral system in action</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold">Example Referral Codes:</h4>
              <div className="grid grid-cols-2 gap-2 mt-2 text-sm font-mono">
                <div>cowg-7ppump (from 9SHyEFo7q6Q2mW6sdB1iBKaueA5yDaNDcwUPHg7ppump)</div>
                <div>cowg-345678 (from TestWallet12345678)</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold">Test Workflow:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm mt-2">
                <li>Generate a referral code using any wallet address</li>
                <li>Validate the code to confirm it exists</li>
                <li>Use the code during wallet authentication to link new users</li>
                <li>Check referral stats to see commission tracking</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}