
import { ArrowLeft, User, Edit, Settings, TreePine, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useLocation } from "wouter";
import { useState } from "react";

export const ProfileSection = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [darkMode, setDarkMode] = useState(false);
  const [userName, setUserName] = useState("Alex Morgan");
  const [userEmail, setUserEmail] = useState("alex.morgan@example.com");

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-4">
        <div className="flex items-center justify-between">
          <Button 
            onClick={() => setLocation('/dashboard')}
            variant="ghost" 
            className="p-2"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </Button>
          <h1 className="font-inter font-bold text-xl text-[#2D3A8C]">
            Profile
          </h1>
          <Button variant="ghost" className="p-2">
            <Settings className="w-6 h-6 text-gray-600" />
          </Button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="p-4">
        <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200 mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-[#2D3A8C] to-[#004E98] rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="font-inter font-bold text-xl text-gray-900 mb-1">
                  {userName}
                </h2>
                <p className="text-gray-600 font-inter text-sm mb-2">
                  {userEmail}
                </p>
                <p className="text-gray-500 font-inter text-xs">
                  Media literacy learner since 2024
                </p>
              </div>
            </div>
            
            <Button 
              className="w-full bg-[#2D3A8C] hover:bg-[#1e2761] text-white font-inter font-medium rounded-[12px]"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200 mb-6">
          <CardContent className="p-6">
            <h3 className="font-inter font-semibold text-lg text-gray-900 mb-4">Quick Actions</h3>
            
            <Button 
              onClick={() => setLocation('/tree')}
              variant="outline" 
              className="w-full mb-3 border-[#2ECC71] text-[#2ECC71] hover:bg-[#2ECC71] hover:text-white font-inter font-medium rounded-[12px] h-12"
            >
              <TreePine className="w-5 h-5 mr-2" />
              View Your Tree
            </Button>
            
            <Button 
              onClick={() => setLocation('/saved')}
              variant="outline" 
              className="w-full border-gray-300 text-gray-700 hover:bg-gray-100 font-inter font-medium rounded-[12px] h-12"
            >
              View Saved Collection
            </Button>
          </CardContent>
        </Card>

        {/* App Settings */}
        <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200 mb-6">
          <CardContent className="p-6">
            <h3 className="font-inter font-semibold text-lg text-gray-900 mb-4">App Settings</h3>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {darkMode ? (
                  <Moon className="w-5 h-5 text-gray-600" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-500" />
                )}
                <div>
                  <p className="font-inter font-medium text-gray-900">Dark Mode</p>
                  <p className="font-inter text-sm text-gray-500">Toggle dark theme</p>
                </div>
              </div>
              <Switch 
                checked={darkMode}
                onCheckedChange={setDarkMode}
                className="data-[state=checked]:bg-[#2D3A8C]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200">
          <CardContent className="p-6">
            <h3 className="font-inter font-semibold text-lg text-gray-900 mb-4">Your Progress</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-[12px]">
                <div className="text-2xl mb-2">🎮</div>
                <p className="font-inter font-bold text-lg text-[#2D3A8C]">1,250</p>
                <p className="font-inter text-xs text-gray-600">Game Points</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-[12px]">
                <div className="text-2xl mb-2">🌳</div>
                <p className="font-inter font-bold text-lg text-[#2ECC71]">62%</p>
                <p className="font-inter text-xs text-gray-600">Tree Growth</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-[12px]">
                <div className="text-2xl mb-2">📊</div>
                <p className="font-inter font-bold text-lg text-[#FFA726]">23</p>
                <p className="font-inter text-xs text-gray-600">Analyses</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-[12px]">
                <div className="text-2xl mb-2">🔥</div>
                <p className="font-inter font-bold text-lg text-[#FF6B6B]">8</p>
                <p className="font-inter text-xs text-gray-600">Day Streak</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
