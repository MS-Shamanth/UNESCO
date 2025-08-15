
import { ArrowLeft, Edit, Settings, TreePine, User, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useLocation } from "wouter";
import { useState } from "react";

export const ProfileSettings = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [darkMode, setDarkMode] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alex Morgan",
    email: "alex.morgan@example.com",
    bio: "Media literacy enthusiast passionate about digital truth"
  });

  return (
    <div className="min-h-screen bg-gray-50">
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
            Profile Settings
          </h1>
          <div className="w-10"></div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Edit Profile Section */}
        <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <h3 className="font-inter font-semibold text-lg text-gray-900">Edit Profile</h3>
              <Button
                onClick={() => setEditMode(!editMode)}
                size="sm"
                variant="outline"
                className="border-[#2D3A8C] text-[#2D3A8C] hover:bg-[#2D3A8C] hover:text-white"
              >
                <Edit className="w-4 h-4 mr-2" />
                {editMode ? 'Save' : 'Edit'}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-[#2D3A8C] rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-inter font-medium text-gray-700 mb-1 block">Name</label>
              <Input
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                disabled={!editMode}
                className="rounded-[12px]"
              />
            </div>
            
            <div>
              <label className="text-sm font-inter font-medium text-gray-700 mb-1 block">Email</label>
              <Input
                value={profile.email}
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                disabled={!editMode}
                className="rounded-[12px]"
              />
            </div>
            
            <div>
              <label className="text-sm font-inter font-medium text-gray-700 mb-1 block">Bio</label>
              <Input
                value={profile.bio}
                onChange={(e) => setProfile({...profile, bio: e.target.value})}
                disabled={!editMode}
                className="rounded-[12px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* App Settings Section */}
        <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200">
          <CardHeader className="pb-4">
            <h3 className="font-inter font-semibold text-lg text-gray-900 flex items-center gap-2">
              <Settings className="w-5 h-5 text-[#2D3A8C]" />
              App Settings
            </h3>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {darkMode ? (
                  <Moon className="w-5 h-5 text-gray-600" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-500" />
                )}
                <div>
                  <p className="font-inter font-medium text-gray-900">Dark Mode</p>
                  <p className="text-sm text-gray-600 font-inter">Toggle dark theme</p>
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

        {/* View Your Tree Section */}
        <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200">
          <CardContent className="p-6">
            <Button
              onClick={() => setLocation('/tree')}
              className="w-full bg-[#2ECC71] hover:bg-[#27AE60] text-white rounded-[12px] flex items-center justify-center gap-2"
            >
              <TreePine className="w-5 h-5" />
              View Your Tree
            </Button>
          </CardContent>
        </Card>

        {/* Additional Settings */}
        <div className="space-y-3">
          <Button 
            variant="outline" 
            className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 rounded-[12px]"
          >
            Privacy Settings
          </Button>
          <Button 
            variant="outline" 
            className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 rounded-[12px]"
          >
            Help & Support
          </Button>
          <Button 
            variant="outline" 
            className="w-full border-red-300 text-red-600 hover:bg-red-50 rounded-[12px]"
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};
