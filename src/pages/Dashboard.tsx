import { useState } from "react";
import { NavigationBar } from "@/components/ui/navigation-bar";
import { FarmerDashboard } from "@/components/farmer/farmer-dashboard";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

interface DashboardProps {
  userType: "farmer" | "admin";
  userData: any;
  onLogout: () => void;
}

export function Dashboard({ userType, userData, onLogout }: DashboardProps) {
  const userName = userType === "farmer" ? userData.name : userData.username;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent-light/20 to-background">
      <NavigationBar
        userName={userName}
        userRole={userType}
        notifications={3}
        onLogout={onLogout}
      />
      
      <main className="container mx-auto px-4 py-6">
        {userType === "farmer" ? (
          <FarmerDashboard userName={userName} />
        ) : (
          <AdminDashboard adminName={userName} />
        )}
      </main>
    </div>
  );
}