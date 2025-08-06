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
      <div className="bg-gradient-to-r from-primary-lighter to-secondary-light p-6 rounded-lg">
        <h1 className="text-2xl font-bold text-primary mb-2">
          Admin Dashboard - Welcome {adminName}! 👨‍💼
        </h1>
        <p className="text-muted-foreground">
          Manage farmers, monitor platform usage, and oversee agricultural activities across regions.
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Farmers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Land Area</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.reduce((sum, user) => sum + user.totalArea, 0)} cents
            </div>
            <p className="text-xs text-muted-foreground">Across {new Set(users.map(u => u.state)).size} states</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.filter(u => u.status === "Active").length}
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round((users.filter(u => u.status === "Active").length / users.length) * 100)}% active rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Crop Varieties</CardTitle>
            <Sprout className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(users.flatMap(u => u.crops)).size}
            </div>
            <p className="text-xs text-muted-foreground">Different crops grown</p>
          </CardContent>
        </Card>
      </div>

      {/* User Management Section */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <CardTitle>Farmer Management</CardTitle>
              <CardDescription>View and manage registered farmers</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
          
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search farmers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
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
            
            <Button variant="outline" onClick={() => {
              setSearchTerm("");
              setStateFilter("");
              setSizeFilter("");
            }}>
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
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-sm">{user.phone}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{user.city}, {user.state}</div>
                      <div className="text-muted-foreground">{user.district}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{user.totalArea} cents</div>
                      <Badge variant="outline" className="text-xs">
                        {getLandSizeCategory(user.totalArea)}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {user.crops.map((crop, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {crop}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(user.status)}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">
                    <div>{new Date(user.joinDate).toLocaleDateString()}</div>
                    <div className="text-muted-foreground text-xs">
                      Last active: {user.lastActive}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setSelectedUser(user)}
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
        <Card className="bg-accent-light">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Farmer Details: {selectedUser.name}</CardTitle>
              <Button variant="outline" onClick={() => setSelectedUser(null)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Contact Information</h4>
                <p className="text-sm text-muted-foreground">Phone: {selectedUser.phone}</p>
                <p className="text-sm text-muted-foreground">
                  Location: {selectedUser.city}, {selectedUser.district}, {selectedUser.state}
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Farming Details</h4>
                <p className="text-sm text-muted-foreground">
                  Total Land: {selectedUser.totalArea} cents
                </p>
                <p className="text-sm text-muted-foreground">
                  Crops: {selectedUser.crops.join(", ")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}