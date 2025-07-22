import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Copy, Share, Users, DollarSign, Gift } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { generateReferralCode, formatReferralDisplay } from "@shared/utils";

interface ReferralStats {
  referralCode: string;
  totalReferrals: number;
  referralEarnings: number;
  referredBy: string | null;
}

export default function ReferralSystem() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [stats, setStats] = useState<ReferralStats | null>(null);
  const [testWallet, setTestWallet] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");
  const [validationCode, setValidationCode] = useState("");
  const [validationResult, setValidationResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch user's referral stats
  useEffect(() => {
    if (user) {
      fetchReferralStats();
    }
  }, [user]);

  const fetchReferralStats = async () => {
    try {
      const response = await fetch('/api/referral/stats');
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to fetch referral stats:', error);
    }
  };

  const handleCopyReferralCode = () => {
    if (stats?.referralCode) {
      navigator.clipboard.writeText(formatReferralDisplay(stats.referralCode));
      toast({
        title: "Copied!",
        description: "Referral code copied to clipboard",
      });
    }
  };

  const handleGenerateCode = async () => {
    if (!testWallet.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/referral/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ wallet: testWallet }),
      });

      if (response.ok) {
        const data = await response.json();
        setGeneratedCode(data.referralCode);
        toast({
          title: "Code Generated",
          description: `Generated referral code: ${formatReferralDisplay(data.referralCode)}`,
        });
      }
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate referral code",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleValidateCode = async () => {
    if (!validationCode.trim()) return;

    try {
      const response = await fetch(`/api/referral/validate/${validationCode}`);
      if (response.ok) {
        const data = await response.json();
        setValidationResult(data);
        toast({
          title: data.valid ? "Valid Code" : "Invalid Code",
          description: data.valid 
            ? `Referrer: ${data.referrerUsername || 'Unknown'}`
            : "This referral code doesn't exist",
          variant: data.valid ? "default" : "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Validation Failed",
        description: "Failed to validate referral code",
        variant: "destructive",
      });
    }
  };

  if (!user) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Referral System</CardTitle>
          <CardDescription>Please login to access referral features</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* User's Referral Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="h-5 w-5" />
            Your Referral Dashboard
          </CardTitle>
          <CardDescription>
            Share your code and earn rewards for every trader you bring to Cowguana
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {stats && (
            <>
              <div className="space-y-2">
                <Label>Your Referral Code</Label>
                <div className="flex gap-2">
                  <div className="flex-1 p-2 bg-muted rounded font-mono text-lg">
                    {formatReferralDisplay(stats.referralCode)}
                  </div>
                  <Button onClick={handleCopyReferralCode} size="sm" variant="outline">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-muted rounded">
                  <Users className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                  <div className="text-2xl font-bold">{stats.totalReferrals}</div>
                  <div className="text-sm text-muted-foreground">Total Referrals</div>
                </div>
                <div className="text-center p-4 bg-muted rounded">
                  <DollarSign className="h-6 w-6 mx-auto mb-2 text-green-600" />
                  <div className="text-2xl font-bold">${stats.referralEarnings.toFixed(2)}</div>
                  <div className="text-sm text-muted-foreground">Earnings</div>
                </div>
              </div>

              {stats.referredBy && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded">
                  <p className="text-sm text-amber-800">
                    <strong>You were referred by:</strong> {formatReferralDisplay(stats.referredBy)}
                  </p>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Code Generator Tool */}
      <Card>
        <CardHeader>
          <CardTitle>Generate Referral Code</CardTitle>
          <CardDescription>
            Test the referral code generation utility (cowg-wallet format)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="testWallet">Test Wallet Address</Label>
            <Input
              id="testWallet"
              placeholder="Enter wallet address"
              value={testWallet}
              onChange={(e) => setTestWallet(e.target.value)}
            />
          </div>
          <Button onClick={handleGenerateCode} disabled={isLoading} className="w-full">
            {isLoading ? "Generating..." : "Generate Code"}
          </Button>
          {generatedCode && (
            <div className="p-3 bg-green-50 border border-green-200 rounded">
              <p className="text-sm text-green-800">
                <strong>Generated:</strong> {formatReferralDisplay(generatedCode)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Code Validator Tool */}
      <Card>
        <CardHeader>
          <CardTitle>Validate Referral Code</CardTitle>
          <CardDescription>
            Check if a referral code is valid and see who it belongs to
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="validationCode">Referral Code</Label>
            <Input
              id="validationCode"
              placeholder="cowg-123abc"
              value={validationCode}
              onChange={(e) => setValidationCode(e.target.value)}
            />
          </div>
          <Button onClick={handleValidateCode} className="w-full">
            Validate Code
          </Button>
          {validationResult && (
            <div className={`p-3 border rounded ${
              validationResult.valid 
                ? "bg-green-50 border-green-200" 
                : "bg-red-50 border-red-200"
            }`}>
              <div className="flex items-center gap-2">
                <Badge variant={validationResult.valid ? "default" : "destructive"}>
                  {validationResult.valid ? "Valid" : "Invalid"}
                </Badge>
                {validationResult.valid && validationResult.referrerUsername && (
                  <span className="text-sm">
                    Belongs to: {validationResult.referrerUsername}
                  </span>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* API Endpoints Reference */}
      <Card>
        <CardHeader>
          <CardTitle>API Endpoints</CardTitle>
          <CardDescription>Available referral system endpoints</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-xs text-muted-foreground space-y-1">
            <div><strong>GET /api/referral/stats</strong> - Get user's referral statistics</div>
            <div><strong>GET /api/referral/validate/:code</strong> - Validate referral code</div>
            <div><strong>POST /api/referral/generate</strong> - Generate code for wallet</div>
            <div><strong>POST /api/users/wallet-auth</strong> - Login with referral code</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}