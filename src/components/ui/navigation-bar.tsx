import { useState } from "react";
import { Button } from "./button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "./dropdown-menu";
import { Bell, User, Settings, LogOut } from "lucide-react";
import { Badge } from "./badge";

interface NavigationBarProps {
  userName: string;
  userRole: "farmer" | "admin";
  notifications?: number;
  onLogout: () => void;
}

export function NavigationBar({ userName, userRole, notifications = 0, onLogout }: NavigationBarProps) {
  return (
    <div className="bg-card border-b border-border shadow-sm">
      {/* Notification Bar */}
      <div className="bg-primary text-primary-foreground px-4 py-2 text-sm text-center">
        🌱 Welcome to AgriWise - Your AI-powered cultivation planning partner
      </div>
      
      {/* Account Bar */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-primary">AgriWise</h1>
          <Badge variant="secondary" className="text-xs">
            {userRole === "farmer" ? "Farmer" : "Admin"}
          </Badge>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            {notifications > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 text-xs flex items-center justify-center p-0"
              >
                {notifications}
              </Badge>
            )}
          </Button>
          
          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span className="font-medium">{userName}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onLogout} className="text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}