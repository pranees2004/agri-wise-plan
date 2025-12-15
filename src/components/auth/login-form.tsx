import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sprout, User, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LoginFormProps {
  onLogin: (userType: "farmer" | "admin", userData: any) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [farmerData, setFarmerData] = useState({ name: "", phone: "", otp: "" });
  const [adminData, setAdminData] = useState({ username: "", password: "" });
  const [otpSent, setOtpSent] = useState(false);
  const { toast } = useToast();

  const handleFarmerAuth = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!otpSent && farmerData.phone) {
      // Simulate OTP sending
      setOtpSent(true);
      toast({
        title: "OTP Sent",
        description: `Verification code sent to ${farmerData.phone}`,
      });
      return;
    }

    if (farmerData.name && farmerData.phone && farmerData.otp) {
      onLogin("farmer", { name: farmerData.name, phone: farmerData.phone });
      toast({
        title: "Welcome!",
        description: `Successfully logged in as ${farmerData.name}`,
      });
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (adminData.username === "admin" && adminData.password === "admin123") {
      onLogin("admin", { username: adminData.username });
      toast({
        title: "Admin Access",
        description: "Successfully logged in as administrator",
      });
    } else {
      toast({
        title: "Invalid Credentials",
        description: "Please check your username and password",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-lighter via-accent-light to-secondary-light flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none"></div>
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mb-4 shadow-lg">
            <Sprout className="h-8 w-8 text-primary-foreground" aria-hidden="true" />
          </div>
          <h1 className="text-4xl font-bold text-primary mb-2">AgriWise</h1>
          <p className="text-foreground/70 font-medium">AI-Powered Cultivation Planning</p>
        </div>

        <Card className="shadow-xl border-primary/10">
          <CardHeader className="bg-gradient-to-r from-primary-lighter/20 to-accent-light/20">
            <CardTitle className="text-center text-2xl font-bold text-primary">Welcome Back</CardTitle>
            <CardDescription className="text-center font-medium">
              Sign in to access your agricultural dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Tabs defaultValue="farmer" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-background/50">
                <TabsTrigger value="farmer" className="flex items-center gap-2 font-semibold">
                  <User className="h-4 w-4" aria-hidden="true" />
                  Farmer
                </TabsTrigger>
                <TabsTrigger value="admin" className="flex items-center gap-2 font-semibold">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Admin
                </TabsTrigger>
              </TabsList>

              <TabsContent value="farmer" className="space-y-4 mt-6">
                <form onSubmit={handleFarmerAuth} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-semibold">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={farmerData.name}
                      onChange={(e) => setFarmerData({ ...farmerData, name: e.target.value })}
                      required
                      aria-label="Full name"
                      aria-required="true"
                      className="focus:ring-primary focus:border-primary"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-semibold">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={farmerData.phone}
                      onChange={(e) => setFarmerData({ ...farmerData, phone: e.target.value })}
                      required
                      aria-label="Phone number"
                      aria-required="true"
                      className="focus:ring-primary focus:border-primary"
                    />
                  </div>

                  {otpSent && (
                    <div className="space-y-2 bg-accent-light/20 p-3 rounded-lg border border-accent/20">
                      <Label htmlFor="otp" className="font-semibold">Verification Code</Label>
                      <Input
                        id="otp"
                        type="text"
                        placeholder="Enter 6-digit OTP"
                        value={farmerData.otp}
                        onChange={(e) => setFarmerData({ ...farmerData, otp: e.target.value })}
                        maxLength={6}
                        required
                        aria-label="One-time password"
                        aria-required="true"
                        className="focus:ring-accent focus:border-accent"
                      />
                    </div>
                  )}

                  <Button type="submit" className="w-full font-semibold py-6 text-base">
                    {otpSent ? "Verify & Login" : "Send OTP"}
                  </Button>
                  
                  <p className="text-center text-sm text-muted-foreground">
                    {isSignUp ? "Already have an account?" : "New farmer?"}{" "}
                    <button
                      type="button"
                      onClick={() => setIsSignUp(!isSignUp)}
                      className="text-primary hover:underline"
                    >
                      {isSignUp ? "Sign In" : "Sign Up"}
                    </button>
                  </p>
                </form>
              </TabsContent>

              <TabsContent value="admin" className="space-y-4 mt-6">
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username" className="font-semibold">Username</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="Enter admin username"
                      value={adminData.username}
                      onChange={(e) => setAdminData({ ...adminData, username: e.target.value })}
                      required
                      aria-label="Admin username"
                      aria-required="true"
                      className="focus:ring-primary focus:border-primary"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password" className="font-semibold">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter password"
                      value={adminData.password}
                      onChange={(e) => setAdminData({ ...adminData, password: e.target.value })}
                      required
                      aria-label="Admin password"
                      aria-required="true"
                      className="focus:ring-primary focus:border-primary"
                    />
                  </div>

                  <Button type="submit" className="w-full font-semibold py-6 text-base">
                    Admin Login
                  </Button>
                  
                  <div className="bg-primary-lighter/20 p-3 rounded-lg border border-primary/20">
                    <p className="text-xs text-center text-foreground font-semibold">
                      Demo credentials: <span className="text-primary font-bold">admin</span> / <span className="text-primary font-bold">admin123</span>
                    </p>
                  </div>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}