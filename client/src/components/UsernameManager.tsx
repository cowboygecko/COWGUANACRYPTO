import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Edit, Save, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function UsernameManager() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveUsername = async () => {
    if (!user || !newUsername.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/save-username', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          wallet: user.walletAddress,
          username: newUsername.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: "Username Updated",
          description: "Your display name has been updated successfully",
        });
        setIsEditing(false);
        setNewUsername("");
        // Refresh the page to show updated username
        window.location.reload();
      } else {
        throw new Error(data.message || 'Failed to update username');
      }
    } catch (error) {
      toast({
        title: "Update Failed",
        description: error instanceof Error ? error.message : "Failed to update username",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetUserInfo = async () => {
    if (!user) return;

    try {
      const response = await fetch(`/api/get-user/${user.walletAddress}`);
      const data = await response.json();

      if (response.ok) {
        toast({
          title: "User Information",
          description: `Username: ${data.username || 'None'}\nWallet Type: ${data.walletType}\nUser ID: ${data.userId}`,
        });
      } else {
        throw new Error(data.message || 'Failed to fetch user info');
      }
    } catch (error) {
      toast({
        title: "Fetch Failed",
        description: error instanceof Error ? error.message : "Failed to fetch user info",
        variant: "destructive",
      });
    }
  };

  if (!user) {
    return null;
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Edit className="h-5 w-5" />
          Username Manager
        </CardTitle>
        <CardDescription>
          Manage your display name for the trading platform
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Current Display Name</Label>
          <div className="text-sm font-medium p-2 bg-muted rounded">
            {user.displayName || user.username}
          </div>
        </div>

        {isEditing ? (
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="newUsername">New Display Name</Label>
              <Input
                id="newUsername"
                placeholder="Enter new display name"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                maxLength={50}
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleSaveUsername}
                disabled={isLoading || !newUsername.trim()}
                className="flex-1"
              >
                <Save className="h-4 w-4 mr-2" />
                {isLoading ? "Saving..." : "Save"}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setIsEditing(false);
                  setNewUsername("");
                }}
                disabled={isLoading}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex gap-2">
            <Button
              onClick={() => setIsEditing(true)}
              variant="outline"
              className="flex-1"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Name
            </Button>
            <Button
              onClick={handleGetUserInfo}
              variant="outline"
              className="flex-1"
            >
              Get Info
            </Button>
          </div>
        )}

        <div className="text-xs text-muted-foreground">
          <strong>API Endpoints:</strong>
          <br />• POST /api/save-username
          <br />• GET /api/get-user/:wallet
        </div>
      </CardContent>
    </Card>
  );
}