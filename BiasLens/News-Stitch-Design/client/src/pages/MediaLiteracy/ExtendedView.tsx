import { ArrowLeft, Share, Bookmark, Eye, TrendingUp, Users, Calendar, Star, X, Bell, Globe, Youtube, ExternalLink, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import { type MediaAnalysisResponse } from "@/lib/api";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export const ExtendedView = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'discussions', 'your-discussions'
  const [analysisResult, setAnalysisResult] = useState<MediaAnalysisResponse | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [enableShare, setEnableShare] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem('currentAnalysis');
    if (stored) {
      try {
        setAnalysisResult(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse stored analysis:', error);
      }
    }

    const shareEnabled = localStorage.getItem('enableShare');
    if (shareEnabled === 'true') {
      setEnableShare(true);
      localStorage.removeItem('enableShare');
    }
  }, []);

  const sources = [
    {
      type: "website",
      name: "BBC News",
      url: "bbc.com/news/climate-report",
      icon: Globe,
      reliability: "High"
    },
    {
      type: "website",
      name: "Reuters",
      url: "reuters.com/environment/climate",
      icon: Globe,
      reliability: "High"
    },
    {
      type: "video",
      name: "Climate Science Explained",
      url: "youtube.com/watch?v=example",
      icon: Youtube,
      reliability: "Medium",
      thumbnail: "🌍"
    },
    {
      type: "video",
      name: "IPCC Report Analysis",
      url: "youtube.com/watch?v=example2",
      icon: Youtube,
      reliability: "High",
      thumbnail: "📊"
    }
  ];

  const getReliabilityColor = (reliability: string) => {
    switch (reliability) {
      case "High": return "#2ECC71";
      case "Medium": return "#FFA726";
      case "Low": return "#FF6B6B";
      default: return "#gray-500";
    }
  };

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    setLocation(`/${tab}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Tabs */}
      <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-4">
        <div className="flex items-center justify-between">
          <Button
            onClick={() => handleNavClick('home')}
            variant="ghost"
            className="p-2"
          >
            <ArrowLeft className={`w-6 h-6 ${activeTab === 'home' ? 'text-blue-500' : 'text-gray-600'}`} />
          </Button>
          <h1 className="font-inter font-bold text-lg text-[#2D3A8C] flex-1 text-center">
            {analysisResult?.title || 'Analysis Result'}
          </h1>
          {/* Profile Button */}
          <Button
            onClick={() => handleNavClick('profile')}
            variant="ghost"
            className="p-2"
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold ${activeTab === 'profile' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}>P</span>
          </Button>
        </div>
        {/* Navigation Tabs */}
        <div className="flex justify-around mt-4">
          <button
            onClick={() => handleNavClick('home')}
            className={`font-inter font-medium text-sm py-2 px-4 rounded-full transition-colors ${activeTab === 'home' ? 'bg-[#2D3A8C] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('discussions')}
            className={`font-inter font-medium text-sm py-2 px-4 rounded-full transition-colors ${activeTab === 'discussions' ? 'bg-[#2D3A8C] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Discussion Form
          </button>
          <button
            onClick={() => handleNavClick('your-discussions')}
            className={`font-inter font-medium text-sm py-2 px-4 rounded-full transition-colors ${activeTab === 'your-discussions' ? 'bg-[#2D3A8C] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Your Discussions
          </button>
        </div>
      </div>

      {/* Main Content Area - Render based on activeTab */}
      <div className="p-4 space-y-6">
        {activeTab === 'home' && (
          <>
            {/* Content Display */}
            {analysisResult ? (
              <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200">
                <CardContent className="p-6">
                  {/* Bias Score */}
                  <div className="flex items-center justify-between mb-4">
                    <Badge
                      className="text-white font-medium rounded-full"
                      style={{ backgroundColor: analysisResult.biasScore > 60 ? "#FF6B6B" : "#2ECC71" }}
                    >
                      {analysisResult.biasScore > 60 ? "High Bias" : "Low Bias"}
                    </Badge>
                    <span className="text-sm text-gray-600 font-inter">
                      {Math.round(analysisResult.credibilityScore)}% credible
                    </span>
                  </div>

                  {/* Featured Image */}
                  <div className="aspect-video bg-gradient-to-br from-blue-500 to-green-500 rounded-[16px] mb-6 flex items-center justify-center">
                    <span className="text-6xl">📰</span>
                  </div>

                  {/* Title */}
                  <h2 className="font-inter font-bold text-xl text-gray-900 leading-tight mb-4">
                    {analysisResult.title}
                  </h2>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                    <span className="font-inter">{analysisResult.mediaType}</span>
                    <span>•</span>
                    <span>Analysis</span>
                    <span>•</span>
                    <span>{new Date(analysisResult.analysisDate).toLocaleDateString()}</span>
                  </div>

                  {/* Content */}
                  <div className="space-y-4 text-gray-700 font-inter leading-relaxed">
                    <p>{analysisResult.content}</p>

                    <div className="bg-[#2D3A8C]/5 border-l-4 border-[#2D3A8C] p-4 rounded-r-[12px] my-6">
                      <p className="font-semibold text-[#2D3A8C] mb-2">AI Analysis</p>
                      <p className="text-gray-700">{analysisResult.biasAnalysis}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mt-6 p-4 bg-gray-50 rounded-[16px]">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#2D3A8C]">
                          {Math.round(analysisResult.overallScore)}
                        </div>
                        <div className="text-xs text-gray-600">Overall Score</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#2ECC71]">
                          {Math.round(analysisResult.credibilityScore)}
                        </div>
                        <div className="text-xs text-gray-600">Credibility</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#004E98]">
                          {Math.round(analysisResult.factualityScore)}
                        </div>
                        <div className="text-xs text-gray-600">Factuality</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200">
                <CardContent className="p-6 text-center">
                  <p className="font-inter text-gray-500">No analysis data available. Please analyze some content first.</p>
                </CardContent>
              </Card>
            )}

            {/* Generational Rewrite */}
            <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-inter font-semibold text-gray-900">Generational Rewrite</h3>
                  <Switch className="data-[state=checked]:bg-[#2ECC71]" />
                </div>
                <p className="text-sm text-gray-600 font-inter">
                  Adapt content complexity for different age groups
                </p>
              </CardHeader>
            </Card>

            {/* Different Sources */}
            <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200">
              <CardHeader className="pb-4">
                <h3 className="font-inter font-semibold text-gray-900">Different Sources</h3>
                <p className="text-sm text-gray-600 font-inter">
                  Cross-reference this story across multiple reliable sources
                </p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {sources.map((source, index) => (
                    <div key={index}>
                      <div className="flex items-center gap-4">
                        {source.type === "video" ? (
                          <div className="w-12 h-12 bg-gray-100 rounded-[8px] flex items-center justify-center">
                            <span className="text-xl">{source.thumbnail}</span>
                          </div>
                        ) : (
                          <div className="w-12 h-12 bg-[#2D3A8C]/10 rounded-[8px] flex items-center justify-center">
                            <source.icon className="w-6 h-6 text-[#2D3A8C]" />
                          </div>
                        )}

                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-inter font-medium text-gray-900 text-sm">
                              {source.name}
                            </h4>
                            <Badge
                              className="rounded-full text-white font-medium text-xs"
                              style={{ backgroundColor: getReliabilityColor(source.reliability) }}
                            >
                              {source.reliability}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-500 font-inter">{source.url}</p>
                        </div>

                        <Button variant="ghost" size="sm" className="p-2">
                          <ExternalLink className="w-4 h-4 text-gray-500" />
                        </Button>
                      </div>
                      {index < sources.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'discussions' && (
          <>
            {/* Discussion Form */}
            <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200">
              <CardHeader className="pb-4">
                <h3 className="font-inter font-semibold text-gray-900">Discussion Forum</h3>
                <p className="text-sm text-gray-600 font-inter">Join the conversation and share your thoughts.</p>
              </CardHeader>
              <CardContent className="pt-0 space-y-4">
                {/* Demo Discussions */}
                {[
                  { id: 1, user: "Alice", topic: "Climate Change Impacts", comment: "The recent report highlights alarming trends.", replies: 5, reactions: 12 },
                  { id: 2, user: "Bob", topic: "Renewable Energy Solutions", comment: "Solar power is becoming increasingly viable.", replies: 8, reactions: 25 },
                  { id: 3, user: "Charlie", topic: "Policy and Legislation", comment: "Government action is crucial for progress.", replies: 3, reactions: 7 },
                ].map(discussion => (
                  <div key={discussion.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                    <div className="flex items-start gap-4">
                      <div className="flex-1">
                        <h4 className="font-inter font-bold text-gray-900 text-sm">{discussion.topic}</h4>
                        <p className="text-gray-700 text-xs font-inter mb-2">{discussion.comment}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500 font-inter">
                          <span>{discussion.user}</span>
                          <span>•</span>
                          <span>{discussion.reactions} Reactions</span>
                          <span>•</span>
                          <span>{discussion.replies} Replies</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-gray-400 cursor-pointer hover:text-blue-500" />
                        <Button variant="outline" size="sm" className="text-xs px-2 py-1 rounded-full">Reply</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Create New Discussion Button */}
            <Button className="fixed bottom-20 right-4 bg-[#2D3A8C] hover:bg-[#252F75] text-white rounded-full h-14 w-14 shadow-lg">
              <span className="text-3xl">+</span>
            </Button>
          </>
        )}

        {activeTab === 'your-discussions' && (
          <Card className="bg-white shadow-sm rounded-[20px] border border-gray-200">
            <CardHeader className="pb-4">
              <h3 className="font-inter font-semibold text-gray-900">Your Discussions</h3>
              <p className="text-sm text-gray-600 font-inter">Manage and view your contributions.</p>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              {/* Placeholder for user's discussions */}
              <p className="text-center text-gray-500 font-inter">Your discussions will appear here.</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4 shadow-lg">
        <div className="flex gap-3">
          <Button
            onClick={() => handleNavClick('home')} // Assuming Get Updates navigates to home for now
            className="flex-1 bg-[#2ECC71] hover:bg-[#27AE60] text-white font-inter font-semibold rounded-[16px] h-12"
          >
            <Bell className="w-4 h-4 mr-2" />
            Get Updates
          </Button>
          <Button
            onClick={() => setShowShareModal(true)}
            variant="outline"
            className="border-[#FFA726] text-[#FFA726] hover:bg-[#FFA726] hover:text-white rounded-[16px] h-12 flex-1"
          >
            <Share className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button
            onClick={() => { /* Save logic */ }}
            className="flex-1 bg-[#2D3A8C] hover:bg-[#252F75] text-white font-inter font-semibold rounded-[16px] h-12"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        </div>
      </div>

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

      {/* Bottom spacing for sticky bar */}
      <div className="h-20"></div>
    </div>
  );
};