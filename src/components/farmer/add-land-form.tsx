import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Thermometer, Droplets } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AddLandFormProps {
  onAddLand: (landData: any) => void;
}

export function AddLandForm({ onAddLand }: AddLandFormProps) {
  const [landData, setLandData] = useState({
    state: "",
    city: "",
    district: "",
    area: "",
    landType: "",
    soilType: "",
    climateType: "",
    waterSource: "",
    previousCrop: "",
    notes: ""
  });
  
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!landData.state || !landData.city || !landData.area) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    onAddLand(landData);
    toast({
      title: "Land Added Successfully",
      description: "Your land details have been saved. AI suggestions will be generated shortly.",
    });
    
    // Reset form
    setLandData({
      state: "",
      city: "",
      district: "",
      area: "",
      landType: "",
      soilType: "",
      climateType: "",
      waterSource: "",
      previousCrop: "",
      notes: ""
    });
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Add Your Land Details
        </CardTitle>
        <CardDescription>
          Provide information about your land to get AI-powered cultivation suggestions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Location Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="state">State *</Label>
              <Select value={landData.state} onValueChange={(value) => setLandData({ ...landData, state: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kerala">Kerala</SelectItem>
                  <SelectItem value="karnataka">Karnataka</SelectItem>
                  <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                  <SelectItem value="andhra-pradesh">Andhra Pradesh</SelectItem>
                  <SelectItem value="maharashtra">Maharashtra</SelectItem>
                  <SelectItem value="punjab">Punjab</SelectItem>
                  <SelectItem value="haryana">Haryana</SelectItem>
                  <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                type="text"
                placeholder="Enter city name"
                value={landData.city}
                onChange={(e) => setLandData({ ...landData, city: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="district">District</Label>
              <Input
                id="district"
                type="text"
                placeholder="Enter district"
                value={landData.district}
                onChange={(e) => setLandData({ ...landData, district: e.target.value })}
              />
            </div>
          </div>

          {/* Land Specifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="area">Area (in cents) *</Label>
              <Input
                id="area"
                type="number"
                placeholder="e.g., 50"
                value={landData.area}
                onChange={(e) => setLandData({ ...landData, area: e.target.value })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="landType">Land Type</Label>
              <Select value={landData.landType} onValueChange={(value) => setLandData({ ...landData, landType: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select land type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="irrigated">Irrigated</SelectItem>
                  <SelectItem value="rain-fed">Rain-fed</SelectItem>
                  <SelectItem value="dry-land">Dry Land</SelectItem>
                  <SelectItem value="wetland">Wetland</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Soil and Climate */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="soilType" className="flex items-center gap-2">
                <Droplets className="h-4 w-4" />
                Soil Type
              </Label>
              <Select value={landData.soilType} onValueChange={(value) => setLandData({ ...landData, soilType: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select soil type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="clay">Clay</SelectItem>
                  <SelectItem value="loam">Loam</SelectItem>
                  <SelectItem value="sandy">Sandy</SelectItem>
                  <SelectItem value="red-soil">Red Soil</SelectItem>
                  <SelectItem value="black-soil">Black Soil</SelectItem>
                  <SelectItem value="alluvial">Alluvial</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="climateType" className="flex items-center gap-2">
                <Thermometer className="h-4 w-4" />
                Climate Type
              </Label>
              <Select value={landData.climateType} onValueChange={(value) => setLandData({ ...landData, climateType: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select climate" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tropical">Tropical</SelectItem>
                  <SelectItem value="subtropical">Subtropical</SelectItem>
                  <SelectItem value="temperate">Temperate</SelectItem>
                  <SelectItem value="semi-arid">Semi-arid</SelectItem>
                  <SelectItem value="arid">Arid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="waterSource">Water Source</Label>
              <Select value={landData.waterSource} onValueChange={(value) => setLandData({ ...landData, waterSource: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select water source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bore-well">Bore Well</SelectItem>
                  <SelectItem value="canal">Canal</SelectItem>
                  <SelectItem value="river">River</SelectItem>
                  <SelectItem value="rainwater">Rainwater</SelectItem>
                  <SelectItem value="pond">Pond</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="previousCrop">Previous Crop</Label>
              <Input
                id="previousCrop"
                type="text"
                placeholder="e.g., Rice, Wheat"
                value={landData.previousCrop}
                onChange={(e) => setLandData({ ...landData, previousCrop: e.target.value })}
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              placeholder="Any additional information about your land..."
              value={landData.notes}
              onChange={(e) => setLandData({ ...landData, notes: e.target.value })}
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full">
            Add Land & Get AI Suggestions
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}