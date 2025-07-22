import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Copy, Users, Database, MemoryStick } from "lucide-react";
import { generateReferralCode } from "@shared/utils";

export default function ReferralTester() {
  const { toast } = useToast();
  const [wallet, setWallet] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [userData, setUserData] = useState<any>(null);
  const [lookupWallet, setLookupWallet] = useState("");
  const [lookupResult, setLookupResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveUser = async (useDatabase = false) => {
    if (!wallet.trim()) {
      toast({
        title: "Wallet Required",
        description: "Please enter a wallet address",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      const myRefCode = generateReferralCode(wallet);
      const endpoint = useDatabase ? '/api/save-user-db' : '/api/save-user';
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          wallet: wallet.trim(),
          referredBy: referralCode.trim() || null,
          myRefCode: myRefCode
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setUserData(data);
        toast({
          title: "User Saved",
          description: `User saved successfully ${useDatabase ? 'to database' : 'in memory'}`,
        });
      } else {
        throw new Error('Failed to save user');
      }
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Failed to save user data",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLookupUser = async () => {
    if (!lookupWallet.trim()) {
      toast({
        title: "Wallet Required",
        description: "Please enter a wallet address to lookup",
        variant: "destructive"
      });
      return;
    }

    try {
      const response = await fetch(`/api/user/${lookupWallet.trim()}`);
      if (response.ok) {
        const data = await response.json();
        setLookupResult(data);
        if (Object.keys(data).length === 0) {
          toast({
            title: "User Not Found",
            description: "No user found with that wallet address",
          });
        } else {
          toast({
            title: "User Found",
            description: "User data retrieved successfully",
          });
        }
      }
    } catch (error) {
      toast({
        title: "Lookup Failed",
        description: "Failed to lookup user data",
        variant: "destructive",
      });
    }
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Copied",
      description: "Referral code copied to clipboard",
    });
  };

  return (
    <div className="space-y-6">
      {/* User Registration Test */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Referral System Tester
          </CardTitle>
          <CardDescription>
            Test the referral system with both in-memory and database storage
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="wallet">Wallet Address</Label>
              <Input
                id="wallet"
                placeholder="Enter wallet address"
                value={wallet}
                onChange={(e) => setWallet(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="referralCode">Referral Code (Optional)</Label>
              <Input
                id="referralCode"
                placeholder="cowg-123abc (optional)"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={() => handleSaveUser(false)}
              disabled={isLoading}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              <MemoryStick className="h-4 w-4 mr-2" />
              Save In Memory
            </Button>
            <Button
              onClick={() => handleSaveUser(true)}
              disabled={isLoading}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              <Database className="h-4 w-4 mr-2" />
              Save to Database
            </Button>
          </div>

          {userData && (
            <div className="p-4 bg-green-50 border border-green-200 rounded">
              <h4 className="font-semibold text-green-800 mb-2">User Saved Successfully</h4>
              <div className="space-y-2 text-sm">
                <div><strong>Wallet:</strong> {userData.user.wallet}</div>
                <div className="flex items-center gap-2">
                  <strong>Referral Code:</strong> 
                  <Badge variant="secondary">{userData.user.refCode || userData.user.referralCode}</Badge>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyCode(userData.user.refCode || userData.user.referralCode)}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
                <div><strong>Referred By:</strong> {userData.user.referredBy || 'None'}</div>
                <div><strong>Joined:</strong> {userData.user.joinedAt ? new Date(userData.user.joinedAt).toLocaleString() : 'N/A'}</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* User Lookup Test */}
      <Card>
        <CardHeader>
          <CardTitle>User Lookup</CardTitle>
          <CardDescription>
            Look up user data by wallet address (in-memory storage)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter wallet address to lookup"
              value={lookupWallet}
              onChange={(e) => setLookupWallet(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleLookupUser}>
              Lookup User
            </Button>
          </div>

          {lookupResult && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded">
              {Object.keys(lookupResult).length === 0 ? (
                <p className="text-blue-800">No user found with that wallet address</p>
              ) : (
                <div className="space-y-2 text-sm">
                  <h4 className="font-semibold text-blue-800">User Found</h4>
                  <div><strong>Wallet:</strong> {lookupResult.wallet}</div>
                  <div><strong>Referral Code:</strong> {lookupResult.refCode}</div>
                  <div><strong>Referred By:</strong> {lookupResult.referredBy || 'None'}</div>
                  <div><strong>Joined:</strong> {new Date(lookupResult.joinedAt).toLocaleString()}</div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* API Documentation */}
      <Card>
        <CardHeader>
          <CardTitle>API Endpoints</CardTitle>
          <CardDescription>Available endpoints for referral system testing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-gray-50 rounded">
              <strong>POST /api/save-user</strong> - Save user in memory (lightweight)
              <div className="text-gray-600 text-xs mt-1">Body: {`{ wallet, referredBy?, myRefCode? }`}</div>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <strong>GET /api/user/:wallet</strong> - Get user from memory
              <div className="text-gray-600 text-xs mt-1">Returns user data or empty object</div>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <strong>POST /api/save-user-db</strong> - Save user to PostgreSQL database
              <div className="text-gray-600 text-xs mt-1">Full database persistence with relationships</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}