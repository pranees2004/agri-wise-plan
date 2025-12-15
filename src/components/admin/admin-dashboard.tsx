import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Users, 
  MapPin, 
  TrendingUp, 
  Sprout, 
  Search, 
  Filter,
  Download,
  Eye
} from "lucide-react";

interface AdminDashboardProps {
  adminName: string;
}

export function AdminDashboard({ adminName }: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [sizeFilter, setSizeFilter] = useState("");
  const [selectedUser, setSelectedUser] = useState<any>(null);

  // Mock user data
  const users = [
    {
      id: 1,
      name: "Ravi Kumar",
      phone: "+91 98765 43210",
      state: "Kerala",
      city: "Kochi",
      district: "Ernakulam",
      totalArea: 75,
      crops: ["Rice", "Coconut"],
      joinDate: "2024-01-15",
      lastActive: "2 hours ago",
      status: "Active"
    },
    {
      id: 2,
      name: "Priya Sharma",
      phone: "+91 87654 32109",
      state: "Karnataka",
      city: "Bangalore",
      district: "Bangalore Rural",
      totalArea: 120,
      crops: ["Tomato", "Cabbage"],
      joinDate: "2024-02-20",
      lastActive: "1 day ago",
      status: "Active"
    },
    {
      id: 3,
      name: "Mohammed Ali",
      phone: "+91 76543 21098",
      state: "Tamil Nadu",
      city: "Coimbatore",
      district: "Coimbatore",
      totalArea: 200,
      crops: ["Cotton", "Sugarcane"],
      joinDate: "2024-01-10",
      lastActive: "3 days ago",
      status: "Inactive"
    },
    {
      id: 4,
      name: "Sunita Patel",
      phone: "+91 65432 10987",
      state: "Maharashtra",
      city: "Pune",
      district: "Pune",
      totalArea: 45,
      crops: ["Onion", "Wheat"],
      joinDate: "2024-03-05",
      lastActive: "5 hours ago",
      status: "Active"
    },
    {
      id: 5,
      name: "Raj Singh",
      phone: "+91 54321 09876",
      state: "Punjab",
      city: "Ludhiana",
      district: "Ludhiana",
      totalArea: 300,
      crops: ["Wheat", "Rice"],
      joinDate: "2024-01-25",
      lastActive: "1 hour ago",
      status: "Active"
    }
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.phone.includes(searchTerm) ||
                         user.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesState = !stateFilter || user.state === stateFilter;
    
    const matchesSize = !sizeFilter || 
                       (sizeFilter === "small" && user.totalArea < 100) ||
                       (sizeFilter === "large" && user.totalArea >= 100);
    
    return matchesSearch && matchesState && matchesSize;
  });

  const getLandSizeCategory = (area: number) => {
    return area < 100 ? "Small" : "Large";
  };

  const getStatusColor = (status: string) => {
    return status === "Active" ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground";
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-lighter to-secondary-light p-6 rounded-lg border border-primary/20">
        <h1 className="text-3xl font-bold text-primary mb-2">
          Admin Dashboard - Welcome {adminName}! 👨‍💼
        </h1>
        <p className="text-foreground/80">
          Manage farmers, monitor platform usage, and oversee agricultural activities across regions.
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-shadow border-primary/10 hover:border-primary/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 group hover:bg-primary-lighter/5 transition-colors">
            <CardTitle className="text-sm font-semibold text-primary">Total Farmers</CardTitle>
            <Users className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{users.length}</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-accent/10 hover:border-accent/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 group hover:bg-accent-light/20 transition-colors">
            <CardTitle className="text-sm font-semibold text-accent">Total Land Area</CardTitle>
            <MapPin className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">
              {users.reduce((sum, user) => sum + user.totalArea, 0)} cents
            </div>
            <p className="text-xs text-muted-foreground">Across {new Set(users.map(u => u.state)).size} states</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-success/10 hover:border-success/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 group hover:bg-success-light/20 transition-colors">
            <CardTitle className="text-sm font-semibold text-success">Active Users</CardTitle>
            <TrendingUp className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">
              {users.filter(u => u.status === "Active").length}
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round((users.filter(u => u.status === "Active").length / users.length) * 100)}% active rate
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-secondary/10 hover:border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 group hover:bg-secondary-light/20 transition-colors">
            <CardTitle className="text-sm font-semibold text-secondary">Crop Varieties</CardTitle>
            <Sprout className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">
              {new Set(users.flatMap(u => u.crops)).size}
            </div>
            <p className="text-xs text-muted-foreground">Different crops grown</p>
          </CardContent>
        </Card>
      </div>

      {/* User Management Section */}
      <Card className="border-primary/10">
        <CardHeader className="bg-gradient-to-r from-primary-lighter/10 to-secondary-light/10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <CardTitle className="text-primary flex items-center gap-2">
                <Users className="h-5 w-5" aria-hidden="true" />
                Farmer Management
              </CardTitle>
              <CardDescription>View and manage registered farmers</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                className="font-semibold"
                aria-label="Export farmer data"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
          
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-primary" />
              <Input
                placeholder="Search farmers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 focus:ring-primary focus:border-primary"
                aria-label="Search farmers by name, phone, or city"
              />
            </div>
            
            <Select value={stateFilter} onValueChange={setStateFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by state" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All States</SelectItem>
                <SelectItem value="Kerala">Kerala</SelectItem>
                <SelectItem value="Karnataka">Karnataka</SelectItem>
                <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                <SelectItem value="Punjab">Punjab</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={sizeFilter} onValueChange={setSizeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by land size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Sizes</SelectItem>
                <SelectItem value="small">Small (under 100 cents)</SelectItem>
                <SelectItem value="large">Large (100+ cents)</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm("");
                setStateFilter("");
                setSizeFilter("");
              }}
              className="font-semibold"
              aria-label="Clear all filters"
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Farmer Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Land Size</TableHead>
                <TableHead>Crops</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow 
                  key={user.id}
                  className="hover:bg-accent/5 transition-colors group"
                >
                  <TableCell className="font-semibold text-primary">{user.name}</TableCell>
                  <TableCell className="text-sm">{user.phone}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="font-medium">{user.city}, {user.state}</div>
                      <div className="text-muted-foreground text-xs">{user.district}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-semibold text-accent">{user.totalArea} cents</div>
                      <Badge variant="outline" className="text-xs font-semibold">
                        {getLandSizeCategory(user.totalArea)}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {user.crops.map((crop, index) => (
                        <Badge key={index} variant="secondary" className="text-xs font-semibold">
                          {crop}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getStatusColor(user.status)} font-semibold`}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">
                    <div className="font-medium">{new Date(user.joinDate).toLocaleDateString()}</div>
                    <div className="text-muted-foreground text-xs">
                      Last active: {user.lastActive}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setSelectedUser(user)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity font-semibold"
                      aria-label={`View details for ${user.name}`}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {filteredUsers.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No farmers found matching your criteria.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Selected User Details Modal would go here */}
      {selectedUser && (
        <Card className="bg-gradient-to-r from-accent-light to-accent-light/50 border-accent/30">
          <CardHeader className="bg-gradient-to-r from-accent-light/50 to-primary-lighter/20">
            <div className="flex justify-between items-center">
              <CardTitle className="text-primary flex items-center gap-2">
                <Users className="h-5 w-5" aria-hidden="true" />
                Farmer Details: {selectedUser.name}
              </CardTitle>
              <Button 
                variant="outline" 
                onClick={() => setSelectedUser(null)}
                className="font-semibold"
                aria-label="Close farmer details"
              >
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-background/50 p-4 rounded-lg border border-border">
                <h4 className="font-semibold text-primary mb-3 flex items-center gap-2">
                  📞 Contact Information
                </h4>
                <p className="text-sm font-medium mb-1">Phone</p>
                <p className="text-sm text-muted-foreground mb-3">{selectedUser.phone}</p>
                <p className="text-sm font-medium mb-1">Location</p>
                <p className="text-sm text-muted-foreground">
                  {selectedUser.city}, {selectedUser.district}, {selectedUser.state}
                </p>
              </div>
              <div className="bg-background/50 p-4 rounded-lg border border-border">
                <h4 className="font-semibold text-accent mb-3 flex items-center gap-2">
                  🌾 Farming Details
                </h4>
                <p className="text-sm font-medium mb-1">Total Land</p>
                <p className="text-sm text-muted-foreground mb-3">
                  {selectedUser.totalArea} cents
                </p>
                <p className="text-sm font-medium mb-1">Crops Grown</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedUser.crops.map((crop, index) => (
                    <Badge key={index} variant="secondary" className="font-semibold">
                      {crop}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}