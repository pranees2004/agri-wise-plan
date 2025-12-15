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
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative hover:bg-accent/50 focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
            aria-label={`Notifications (${notifications} unread)`}
            title={`You have ${notifications} unread notifications`}
          >
            <Bell className="h-5 w-5 text-primary" />
            {notifications > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 text-xs flex items-center justify-center p-0 font-bold"
                aria-live="polite"
              >
                {notifications}
              </Badge>
            )}
          </Button>
          
          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                className="flex items-center space-x-2 hover:bg-accent/50 focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                aria-label={`User menu for ${userName}`}
              >
                <User className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">{userName}</span>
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