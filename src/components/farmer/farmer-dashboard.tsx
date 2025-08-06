import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, MapPin, History, TrendingUp, Sprout } from "lucide-react";
import { AddLandForm } from "./add-land-form";
import { CultivationSuggestions } from "./cultivation-suggestions";

interface FarmerDashboardProps {
  userName: string;
}

export function FarmerDashboard({ userName }: FarmerDashboardProps) {
  const [currentView, setCurrentView] = useState<"dashboard" | "add-land" | "suggestions">("dashboard");
  const [landData, setLandData] = useState<any>(null);
  const [cultivationHistory] = useState([
    {
      id: 1,
      crop: "Rice (Ponni)",
      area: "30 cents",
      season: "Kharif 2024",
      status: "Harvested",
      yield: "4.2 tons"
    },
    {
      id: 2,
      crop: "Tomato (Hybrid)",
      area: "20 cents",
      season: "Rabi 2023-24",
      status: "Completed",
      yield: "28 tons"
    }
  ]);

  const handleAddLand = (newLandData: any) => {
    setLandData(newLandData);
    setCurrentView("suggestions");
  };

  if (currentView === "add-land") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Add Your Land</h1>
          <Button variant="outline" onClick={() => setCurrentView("dashboard")}>
            Back to Dashboard
          </Button>
        </div>
        <AddLandForm onAddLand={handleAddLand} />
      </div>
    );
  }

  if (currentView === "suggestions" && landData) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">AI Cultivation Suggestions</h1>
          <Button variant="outline" onClick={() => setCurrentView("dashboard")}>
            Back to Dashboard
          </Button>
        </div>
        <CultivationSuggestions 
          landData={landData} 
          totalArea={parseInt(landData.area) || 0}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-lighter to-accent-light p-6 rounded-lg">
        <h1 className="text-2xl font-bold text-primary mb-2">
          Welcome back, {userName}! 🌱
        </h1>
        <p className="text-muted-foreground">
          Ready to plan your next cultivation cycle? Let our AI help you make the best decisions for your land.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Land</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">125 cents</div>
            <p className="text-xs text-muted-foreground">Across 3 locations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Crops</CardTitle>
            <Sprout className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">Currently growing</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Yield</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.8 tons</div>
            <p className="text-xs text-muted-foreground">+12% from last season</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Add Land & Cultivate */}
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Add Land & Plan Cultivation
            </CardTitle>
            <CardDescription>
              Input your land details and get AI-powered crop suggestions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className="w-full" 
              onClick={() => setCurrentView("add-land")}
            >
              Start Planning
            </Button>
          </CardContent>
        </Card>

        {/* History */}
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5 text-accent" />
              Cultivation History
            </CardTitle>
            <CardDescription>
              View your past cultivation records and performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {cultivationHistory.slice(0, 2).map((record) => (
                <div key={record.id} className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium">{record.crop}</p>
                    <p className="text-muted-foreground">{record.area} • {record.season}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-success">{record.yield}</p>
                    <p className="text-muted-foreground">{record.status}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Records
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent AI Suggestions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent AI Recommendations</CardTitle>
          <CardDescription>
            Latest suggestions based on weather and market conditions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-accent-light p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="bg-primary w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium">Optimal Planting Window</h4>
                  <p className="text-sm text-muted-foreground">
                    Based on weather patterns, start rice planting in the next 2 weeks for best yield potential.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-warning/10 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="bg-warning w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium">Market Price Alert</h4>
                  <p className="text-sm text-muted-foreground">
                    Tomato prices are 15% higher than usual. Consider increasing tomato cultivation area.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-success-light p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="bg-success w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-medium">Irrigation Reminder</h4>
                  <p className="text-sm text-muted-foreground">
                    Your crops need watering. Optimal time: early morning or late evening.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}