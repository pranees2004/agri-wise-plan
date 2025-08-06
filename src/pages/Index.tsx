import { useState } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { Dashboard } from "./Dashboard";

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState<"farmer" | "admin">("farmer");
  const [userData, setUserData] = useState<any>(null);

  const handleLogin = (type: "farmer" | "admin", data: any) => {
    setUserType(type);
    setUserData(data);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserType("farmer");
    setUserData(null);
  };

  if (isAuthenticated && userData) {
    return (
      <Dashboard 
        userType={userType} 
        userData={userData} 
        onLogout={handleLogout} 
      />
    );
  }

  return <LoginForm onLogin={handleLogin} />;
};

export default Index;
