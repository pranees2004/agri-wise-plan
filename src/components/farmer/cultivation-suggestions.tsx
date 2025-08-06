import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sprout, TrendingUp, Calendar, DollarSign, Droplets, Thermometer } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CropSuggestion {
  id: string;
  name: string;
  variety: string;
  suitability: "High" | "Medium" | "Low";
  expectedYield: string;
  growthPeriod: string;
  profitability: "High" | "Medium" | "Low";
  waterRequirement: "High" | "Medium" | "Low";
  description: string;
  pros: string[];
  cons: string[];
}

interface CultivationSuggestionsProps {
  landData: any;
  totalArea: number;
}

export function CultivationSuggestions({ landData, totalArea }: CultivationSuggestionsProps) {
  const [selectedCrops, setSelectedCrops] = useState<{[key: string]: number}>({});
  const { toast } = useToast();

  // Mock AI suggestions based on land data
  const suggestions: CropSuggestion[] = [
    {
      id: "rice-ponni",
      name: "Rice",
      variety: "Ponni",
      suitability: "High",
      expectedYield: "4-5 tons/acre",
      growthPeriod: "120-130 days",
      profitability: "High",
      waterRequirement: "High",
      description: "Traditional variety suitable for your wetland area with good water availability.",
      pros: ["High market demand", "Proven variety", "Good resistance to pests"],
      cons: ["Requires continuous water supply", "Higher labor cost"]
    },
    {
      id: "tomato-hybrid",
      name: "Tomato",
      variety: "Hybrid",
      suitability: "High",
      expectedYield: "25-30 tons/acre",
      growthPeriod: "75-85 days",
      profitability: "High",
      waterRequirement: "Medium",
      description: "High-value cash crop with excellent market potential in your region.",
      pros: ["High profit margin", "Quick returns", "Good market access"],
      cons: ["Requires technical knowledge", "Market price fluctuation"]
    },
    {
      id: "banana-grand-naine",
      name: "Banana",
      variety: "Grand Naine",
      suitability: "Medium",
      expectedYield: "30-40 tons/acre",
      growthPeriod: "12-14 months",
      profitability: "High",
      waterRequirement: "Medium",
      description: "Long-term crop with steady income potential.",
      pros: ["Consistent income", "Export potential", "Less seasonal dependency"],
      cons: ["Long gestation period", "Requires initial investment"]
    },
    {
      id: "coconut-dwarf",
      name: "Coconut",
      variety: "Dwarf Variety",
      suitability: "Medium",
      expectedYield: "80-100 nuts/tree/year",
      growthPeriod: "3-4 years to maturity",
      profitability: "Medium",
      waterRequirement: "Medium",
      description: "Perennial crop suitable for long-term investment.",
      pros: ["Multiple income sources", "Low maintenance", "Long productive life"],
      cons: ["Takes time to mature", "Lower immediate returns"]
    }
  ];

  const getSuitabilityColor = (suitability: string) => {
    switch (suitability) {
      case "High": return "bg-success text-success-foreground";
      case "Medium": return "bg-warning text-warning-foreground";
      case "Low": return "bg-destructive text-destructive-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getProfitabilityIcon = (profitability: string) => {
    const color = profitability === "High" ? "text-success" : 
                  profitability === "Medium" ? "text-warning" : "text-muted-foreground";
    return <DollarSign className={`h-4 w-4 ${color}`} />;
  };

  const getWaterIcon = (requirement: string) => {
    const color = requirement === "High" ? "text-blue-500" : 
                  requirement === "Medium" ? "text-blue-400" : "text-muted-foreground";
    return <Droplets className={`h-4 w-4 ${color}`} />;
  };

  const handleAreaAllocation = (cropId: string, area: number) => {
    setSelectedCrops(prev => ({ ...prev, [cropId]: area }));
  };

  const totalAllocatedArea = Object.values(selectedCrops).reduce((sum, area) => sum + area, 0);
  const remainingArea = totalArea - totalAllocatedArea;

  const handleConfirmSelection = () => {
    if (totalAllocatedArea === 0) {
      toast({
        title: "No crops selected",
        description: "Please select at least one crop and allocate area.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Cultivation Plan Confirmed",
      description: `Successfully planned cultivation for ${totalAllocatedArea} cents.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-primary-lighter p-4 rounded-lg">
        <h2 className="text-xl font-bold text-primary mb-2">
          AI Cultivation Suggestions for {landData.city}, {landData.state}
        </h2>
        <p className="text-muted-foreground">
          Based on your land area of {totalArea} cents, soil type: {landData.soilType}, and climate: {landData.climateType}
        </p>
        <div className="mt-2 text-sm">
          <span className="font-medium">Available Area: </span>
          <span className={remainingArea < 0 ? "text-destructive" : "text-success"}>
            {remainingArea} cents remaining
          </span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {suggestions.map((crop) => (
          <Card key={crop.id} className="relative">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Sprout className="h-5 w-5 text-accent" />
                    {crop.name}
                  </CardTitle>
                  <CardDescription>{crop.variety}</CardDescription>
                </div>
                <Badge className={getSuitabilityColor(crop.suitability)}>
                  {crop.suitability} Suitability
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{crop.description}</p>
              
              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-accent" />
                  <span>{crop.expectedYield}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-accent" />
                  <span>{crop.growthPeriod}</span>
                </div>
                <div className="flex items-center gap-2">
                  {getProfitabilityIcon(crop.profitability)}
                  <span>{crop.profitability} Profit</span>
                </div>
                <div className="flex items-center gap-2">
                  {getWaterIcon(crop.waterRequirement)}
                  <span>{crop.waterRequirement} Water</span>
                </div>
              </div>

              {/* Pros and Cons */}
              <div className="grid grid-cols-1 gap-3 text-xs">
                <div>
                  <h4 className="font-medium text-success mb-1">Advantages:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {crop.pros.map((pro, index) => (
                      <li key={index}>{pro}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-destructive mb-1">Considerations:</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {crop.cons.map((con, index) => (
                      <li key={index}>{con}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Area Allocation */}
              <div className="pt-4 border-t">
                <Label htmlFor={`area-${crop.id}`} className="text-sm font-medium">
                  Allocate Area (cents)
                </Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    id={`area-${crop.id}`}
                    type="number"
                    placeholder="0"
                    min="0"
                    max={totalArea}
                    value={selectedCrops[crop.id] || ""}
                    onChange={(e) => handleAreaAllocation(crop.id, parseInt(e.target.value) || 0)}
                    className="flex-1"
                  />
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleAreaAllocation(crop.id, Math.min(remainingArea + (selectedCrops[crop.id] || 0), totalArea))}
                  >
                    Max
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Confirm Selection */}
      {totalAllocatedArea > 0 && (
        <Card className="bg-accent-light">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Ready to proceed?</h3>
                <p className="text-sm text-muted-foreground">
                  {totalAllocatedArea} cents allocated, {remainingArea} cents remaining
                </p>
              </div>
              <Button onClick={handleConfirmSelection}>
                Confirm Cultivation Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}