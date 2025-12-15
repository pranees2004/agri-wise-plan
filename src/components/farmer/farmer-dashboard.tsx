import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, MapPin, History, TrendingUp, Sprout, GripHorizontal } from "lucide-react";
import { AddLandForm } from "./add-land-form";
import { CultivationSuggestions } from "./cultivation-suggestions";

interface FarmerDashboardProps {
  userName: string;
}

interface StatCard {
  id: string;
  type: "land" | "crops" | "yield";
}

export function FarmerDashboard({ userName }: FarmerDashboardProps) {
  const [currentView, setCurrentView] = useState<"dashboard" | "add-land" | "suggestions">("dashboard");
  const [landData, setLandData] = useState<any>(null);
  const [draggedCard, setDraggedCard] = useState<string | null>(null);
  const [statCards, setStatCards] = useState<StatCard[]>([
    { id: "land", type: "land" },
    { id: "crops", type: "crops" },
    { id: "yield", type: "yield" },
  ]);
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

  const handleDragStart = (cardId: string) => {
    setDraggedCard(cardId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (targetId: string) => {
    if (!draggedCard || draggedCard === targetId) return;
    
    const draggedIndex = statCards.findIndex(c => c.id === draggedCard);
    const targetIndex = statCards.findIndex(c => c.id === targetId);
    
    const newCards = [...statCards];
    [newCards[draggedIndex], newCards[targetIndex]] = [newCards[targetIndex], newCards[draggedIndex]];
    setStatCards(newCards);
    setDraggedCard(null);
  };

  const handleDragEnd = () => {
    setDraggedCard(null);
  };

  const renderStatCard = (card: StatCard, index: number) => {
    switch (card.type) {
      case "land":
        return (
          <Card 
            key={card.id}
            draggable
            onDragStart={() => handleDragStart(card.id)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(card.id)}
            onDragEnd={handleDragEnd}
            className={`cursor-move hover:shadow-lg transition-all ${
              draggedCard === card.id ? "opacity-60 scale-95" : ""
            } group`}
            role="region"
            aria-label="Total land statistics card, draggable"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 group-hover:bg-accent/5 transition-colors">
              <CardTitle className="text-sm font-medium">Total Land</CardTitle>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <GripHorizontal className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">125 cents</div>
              <p className="text-xs text-muted-foreground">Across 3 locations</p>
            </CardContent>
          </Card>
        );
      case "crops":
        return (
          <Card 
            key={card.id}
            draggable
            onDragStart={() => handleDragStart(card.id)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(card.id)}
            onDragEnd={handleDragEnd}
            className={`cursor-move hover:shadow-lg transition-all ${
              draggedCard === card.id ? "opacity-60 scale-95" : ""
            } group`}
            role="region"
            aria-label="Active crops statistics card, draggable"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 group-hover:bg-accent/5 transition-colors">
              <CardTitle className="text-sm font-medium">Active Crops</CardTitle>
              <div className="flex items-center gap-2">
                <Sprout className="h-4 w-4 text-success" />
                <GripHorizontal className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">4</div>
              <p className="text-xs text-muted-foreground">Currently growing</p>
            </CardContent>
          </Card>
        );
      case "yield":
        return (
          <Card 
            key={card.id}
            draggable
            onDragStart={() => handleDragStart(card.id)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(card.id)}
            onDragEnd={handleDragEnd}
            className={`cursor-move hover:shadow-lg transition-all ${
              draggedCard === card.id ? "opacity-60 scale-95" : ""
            } group`}
            role="region"
            aria-label="Average yield statistics card, draggable"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 group-hover:bg-accent/5 transition-colors">
              <CardTitle className="text-sm font-medium">Avg. Yield</CardTitle>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-accent" />
                <GripHorizontal className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">4.8 tons</div>
              <p className="text-xs text-muted-foreground">+12% from last season</p>
            </CardContent>
          </Card>
        );
    }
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
      <div className="bg-gradient-to-r from-primary-lighter/10 to-accent-light/10 p-6 rounded-lg border border-border/50">
        <h2 className="text-sm font-semibold text-primary mb-4 flex items-center gap-2">
          <Sprout className="h-4 w-4" />
          Your Statistics (Drag to reorder)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statCards.map((card) => renderStatCard(card, statCards.indexOf(card)))}
        </div>
      </div>

      {/* Main Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Add Land & Cultivate */}
        <Card className="cursor-pointer hover:shadow-lg hover:border-primary/30 transition-all focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 group">
          <CardHeader className="group-hover:bg-primary-lighter/5 transition-colors">
            <CardTitle className="flex items-center gap-2 text-primary">
              <Plus className="h-5 w-5" aria-hidden="true" />
              Add Land & Plan Cultivation
            </CardTitle>
            <CardDescription>
              Input your land details and get AI-powered crop suggestions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className="w-full font-semibold" 
              onClick={() => setCurrentView("add-land")}
              aria-label="Start planning new cultivation"
            >
              Start Planning
            </Button>
          </CardContent>
        </Card>

        {/* History */}
        <Card className="cursor-pointer hover:shadow-lg hover:border-accent/30 transition-all focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 group">
          <CardHeader className="group-hover:bg-accent-light/20 transition-colors">
            <CardTitle className="flex items-center gap-2 text-accent">
              <History className="h-5 w-5" aria-hidden="true" />
              Cultivation History
            </CardTitle>
            <CardDescription>
              View your past cultivation records and performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {cultivationHistory.slice(0, 2).map((record) => (
                <div key={record.id} className="flex justify-between items-center text-sm bg-background/50 p-2 rounded hover:bg-accent/10 transition-colors">
                  <div>
                    <p className="font-medium text-foreground">{record.crop}</p>
                    <p className="text-muted-foreground text-xs">{record.area} • {record.season}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-success">{record.yield}</p>
                    <p className="text-muted-foreground text-xs">{record.status}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button 
              variant="outline" 
              className="w-full mt-4 font-semibold"
              aria-label="View all cultivation records"
            >
              View All Records
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent AI Suggestions */}
      <Card className="border-primary/20">
        <CardHeader className="bg-gradient-to-r from-primary-lighter/10 to-accent-light/10">
          <CardTitle className="flex items-center gap-2">
            <Sprout className="h-5 w-5 text-primary" aria-hidden="true" />
            Recent AI Recommendations
          </CardTitle>
          <CardDescription>
            Latest suggestions based on weather and market conditions
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-accent-light to-accent-light/50 p-4 rounded-lg border border-accent/20 hover:shadow-md transition-shadow group">
              <div className="flex items-start gap-3">
                <div className="bg-primary w-3 h-3 rounded-full mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform" aria-hidden="true"></div>
                <div>
                  <h4 className="font-semibold text-primary">Optimal Planting Window</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Based on weather patterns, start rice planting in the next 2 weeks for best yield potential.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-warning/20 to-warning/10 p-4 rounded-lg border border-warning/20 hover:shadow-md transition-shadow group">
              <div className="flex items-start gap-3">
                <div className="bg-warning w-3 h-3 rounded-full mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform" aria-hidden="true"></div>
                <div>
                  <h4 className="font-semibold text-warning">Market Price Alert</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Tomato prices are 15% higher than usual. Consider increasing tomato cultivation area.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-success-light to-success-light/50 p-4 rounded-lg border border-success/20 hover:shadow-md transition-shadow group">
              <div className="flex items-start gap-3">
                <div className="bg-success w-3 h-3 rounded-full mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform" aria-hidden="true"></div>
                <div>
                  <h4 className="font-semibold text-success">Irrigation Reminder</h4>
                  <p className="text-sm text-muted-foreground mt-1">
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