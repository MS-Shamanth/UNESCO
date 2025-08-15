import { Link, Camera, Mic, Image, Upload, Menu, User, Gamepad2, TreePine, MessageSquare, Save, Eye, Edit, Settings, Moon, Sun, X, Share, Plus, Bell, Bookmark, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { OverlayQuickResult } from "./OverlayQuickResult";
import { mediaApi, type MediaAnalysisResponse } from "@/lib/api";
import { useDemo } from "@/hooks/useDemo";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export const MainDashboard = (): JSX.Element => {
  const [inputValue, setInputValue] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<MediaAnalysisResponse | null>(null);
  const [savedItems, setSavedItems] = useState<MediaAnalysisResponse[]>([]);
  const [showUploadDropdown, setShowUploadDropdown] = useState(false);
  const [, setLocation] = useLocation();
  const { isLoggedIn, user } = useDemo();

  const { toast } = useToast();

  // Load saved items from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('savedItems');
    if (saved) {
      try {
        setSavedItems(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to parse saved items:', error);
      }
    }
  }, []);

  const handleSave = () => {
    if (analysisResult) {
      const newSavedItems = [analysisResult, ...savedItems];
      setSavedItems(newSavedItems);
      localStorage.setItem('savedItems', JSON.stringify(newSavedItems));
      toast({
        title: "Content Saved!",
        description: "Analysis has been added to your saved collection.",
      });
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showUploadDropdown) {
        setShowUploadDropdown(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showUploadDropdown]);

  const analysisMutation = useMutation({
    mutationFn: async (data: { title: string; content: string; mediaType: string; sourceUrl?: string }) => {
      return await mediaApi.analyze({
        ...data,
        userId: userId || "guest", // Use guest if userId is not available
      });
    },
    onSuccess: (result) => {
      setAnalysisResult(result);
      setShowResult(true);
      setTimeout(() => setShowOverlay(true), 1500);
      setIsAnalyzing(false); // Set analyzing to false on success
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to analyze media content",
        variant: "destructive",
      });
      setIsAnalyzing(false); // Set analyzing to false on error
    },
  });

  const handleAnalyze = () => {
    if (inputValue.trim()) {
      setIsAnalyzing(true); // Set analyzing to true when analysis starts
      analysisMutation.mutate({
        title: "User Input Analysis",
        content: inputValue.trim(),
        mediaType: "article", // Default to article, could be inferred
      });
    }
  };

  const getBiasColor = (score: number) => score > 60 ? "#FF6B6B" : "#2ECC71";
  const getBiasLabel = (score: number) => score > 60 ? "High Bias" : "Low Bias";

  // --- New state and handlers for profile drawer ---
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // Assuming dark mode state is needed
  const [showShareModal, setShowShareModal] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  const handleProfileClick = () => {
    setLocation('/profile-settings'); // Navigate to a separate profile settings page
  };
  // --- End new state and handlers ---


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="font-inter font-bold text-xl text-[#2D3A8C]">
            ML
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              className="p-2"
            >
              <Bell className="w-6 h-6 text-gray-600" />
            </Button>
            <Button
              onClick={handleProfileClick} // Use the new handler
              variant="ghost"
              className="p-2"
            >
              <User className="w-6 h-6 text-gray-600" />
            </Button>
          </div>
        </div>
      </div>


      {/* Main Content */}
      <main className="p-6 pb-24">
          {/* Input Section */}
          <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200 mb-8">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-inter font-medium text-gray-700 mb-2">
                    Paste link or upload content
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Enter URL, paste text, or upload media..."
                      className="w-full pl-10 pr-16 py-3 border border-gray-300 rounded-[15px] font-inter text-sm focus:outline-none focus:ring-2 focus:ring-[#2D3A8C] focus:border-transparent"
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <div className="relative">
                        <Button
                          onClick={() => setShowUploadDropdown(!showUploadDropdown)}
                          size="sm"
                          variant="ghost"
                          className="p-1 h-8 w-8 rounded-full bg-[#2D3A8C] hover:bg-[#252F75] text-white"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>

                        {showUploadDropdown && (
                          <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-[12px] shadow-lg py-2 z-10 min-w-[140px]">
                            <button className="w-full px-4 py-2 text-left text-sm font-inter text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                              <Camera className="w-4 h-4 text-[#2D3A8C]" />
                              Camera
                            </button>
                            <button className="w-full px-4 py-2 text-left text-sm font-inter text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                              <Mic className="w-4 h-4 text-[#2D3A8C]" />
                              Voice
                            </button>
                            <button className="w-full px-4 py-2 text-left text-sm font-inter text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                              <Upload className="w-4 h-4 text-[#2D3A8C]" />
                              Photos
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleAnalyze}
                  disabled={!inputValue.trim() || isAnalyzing}
                  className="w-full bg-[#2D3A8C] hover:bg-[#252F75] text-white rounded-[15px] py-3 font-inter font-semibold disabled:bg-gray-300"
                >
                  {isAnalyzing ? "Analyzing..." : "Analyze Content"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          {showResult && (
            <div className="space-y-4">
              <h2 className="font-inter font-bold text-xl text-gray-900 mb-4">
                Analysis Results
              </h2>

              {analysisResult && (
                <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200 hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge 
                            className="rounded-full text-white font-medium text-xs"
                            style={{ backgroundColor: getBiasColor(analysisResult.biasScore) }}
                          >
                            {getBiasLabel(analysisResult.biasScore)}
                          </Badge>
                          <span className="text-xs text-gray-500 font-inter">
                            {Math.round(analysisResult.credibilityScore)}% credible
                          </span>
                        </div>
                        <h3 className="font-inter font-semibold text-gray-900 leading-tight">
                          {analysisResult.title}
                        </h3>
                        <p className="text-sm text-gray-600 font-inter mt-1">
                          Analysis Type: {analysisResult.mediaType}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-gray-700 font-inter leading-relaxed mb-3">
                      {analysisResult.biasAnalysis}
                    </p>
                    <div className="flex items-center gap-4 text-sm mb-4">
                      <span className="text-gray-600">
                        Overall Score: <strong className="text-[#2D3A8C]">{Math.round(analysisResult.overallScore)}/100</strong>
                      </span>
                      <span className="text-gray-600">
                        Factuality: <strong className="text-[#2ECC71]">{Math.round(analysisResult.factualityScore)}/100</strong>
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleSave}
                        size="sm" 
                        variant="outline" 
                        className="border-[#2ECC71] text-[#2ECC71] hover:bg-[#2ECC71] hover:text-white rounded-[8px]"
                      >
                        <Bookmark className="w-4 h-4 mr-1" />
                        Save
                      </Button>
                      <Button 
                        size="sm" 
                        onClick={() => setShowShareModal(true)}
                        className="bg-[#FFA726] hover:bg-[#FF9800] text-white font-inter font-medium rounded-[12px]"
                      >
                        <Share className="w-4 h-4 mr-1" />
                        Share
                      </Button>
                      <Button 
                        size="sm" 
                        onClick={() => {
                          localStorage.setItem('currentAnalysis', JSON.stringify(analysisResult));
                          setLocation('/extended-view');
                        }}
                        className="bg-[#004E98] hover:bg-[#003875] text-white font-inter font-medium rounded-[12px]"
                      >
                        View More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Saved Collection */}
          <div className="mb-8">
            <h3 className="font-inter font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-[#2ECC71]" />
              Saved Collection ({savedItems.length})
            </h3>
            {savedItems.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Bookmark className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="font-inter">No saved analyses yet</p>
                <p className="font-inter text-sm">Content you save will appear here</p>
              </div>
            ) : (
              <div className="space-y-3">
                {savedItems.slice(0, 3).map((item, index) => (
                  <Card key={index} className="bg-white shadow-sm rounded-[15px] border border-gray-200 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-inter font-semibold text-sm text-gray-900 mb-1">
                          {item.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-[#2ECC71]"></div>
                            <span>Bias: {Math.round(item.biasScore)}%</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-[#004E98]"></div>
                            <span>Fact: {Math.round(item.factualityScore)}%</span>
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={() => {
                          localStorage.setItem('currentAnalysis', JSON.stringify(item));
                          setLocation('/extended-view');
                        }}
                        size="sm" 
                        variant="ghost"
                        className="text-[#2D3A8C] hover:bg-[#2D3A8C]/10"
                      >
                        View
                      </Button>
                    </div>
                  </Card>
                ))}
                {savedItems.length > 3 && (
                  <Button
                    variant="ghost"
                    className="w-full text-[#2D3A8C] hover:bg-[#2D3A8C]/10"
                    onClick={() => {
                      // Navigate to full saved collection view
                      setLocation('/saved');
                    }}
                  >
                    View All ({savedItems.length})
                  </Button>
                )}
              </div>
            )}
          </div>
        </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 shadow-lg">
        <div className="flex items-center justify-around">
          <Button 
            onClick={() => setLocation('/game')}
            variant="ghost" 
            size="sm" 
            className="flex flex-col items-center gap-1 p-2 rounded-[12px] hover:bg-gray-100"
          >
            <Gamepad2 className="w-5 h-5 text-gray-600" />
            <span className="text-xs font-inter text-gray-600">Game</span>
          </Button>

          <Button 
            onClick={() => setLocation('/tree')}
            variant="ghost" 
            size="sm" 
            className="flex flex-col items-center gap-1 p-2 rounded-[12px] hover:bg-gray-100"
          >
            <TreePine className="w-5 h-5 text-gray-600" />
            <span className="text-xs font-inter text-gray-600">Tree</span>
          </Button>

          <Button 
            onClick={() => setLocation('/discussion')}
            variant="ghost" 
            size="sm" 
            className="flex flex-col items-center gap-1 p-2 rounded-[12px] hover:bg-gray-100"
          >
            <MessageSquare className="w-5 h-5 text-gray-600" />
            <span className="text-xs font-inter text-gray-600">Discussion</span>
          </Button>
        </div>
      </div>

      {/* Profile Drawer - Replaced with Navigation to separate page */}
      {/* The drawer component and its content are no longer needed here as navigation is handled */}
      {/* Profile Drawer - Replaced with Navigation to separate page */}
      {/* The drawer component and its content are no longer needed here as navigation is handled */}
      {/* Profile Drawer - Replaced with Navigation to separate page */}
      {/* The drawer component and its content are no longer needed here as navigation is handled */}

      {/* Share Modal */}
      <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-inter font-bold text-xl text-[#2D3A8C]">Share Analysis</DialogTitle>
          </DialogHeader>
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-[12px]">
              <Input 
                value="https://medialiteracy.app/analysis/abc123"
                readOnly
                className="flex-1 border-0 bg-transparent font-inter text-sm"
              />
              <Button 
                size="sm" 
                onClick={() => {
                  navigator.clipboard.writeText("https://medialiteracy.app/analysis/abc123");
                  toast({ title: "Link copied to clipboard!" });
                }}
                className="bg-[#2D3A8C] hover:bg-[#1e2761] text-white rounded-[8px]"
              >
                Copy
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Button variant="outline" className="h-12 flex flex-col items-center gap-1 rounded-[12px]">
                <span className="text-lg">📧</span>
                <span className="text-xs">Email</span>
              </Button>
              <Button variant="outline" className="h-12 flex flex-col items-center gap-1 rounded-[12px]">
                <span className="text-lg">📱</span>
                <span className="text-xs">SMS</span>
              </Button>
              <Button variant="outline" className="h-12 flex flex-col items-center gap-1 rounded-[12px]">
                <span className="text-lg">🐦</span>
                <span className="text-xs">Twitter</span>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Overlay Quick Result */}
      {analysisResult && (
        <OverlayQuickResult 
          type="incident"
          isVisible={showOverlay}
          analysisResult={analysisResult}
          onClose={() => setShowOverlay(false)}
          onViewMore={() => {
            setShowOverlay(false);
            setLocation('/extended');
          }}
        />
      )}
    </div>
  );
};