import { ArrowLeft, Bell, BellOff, MessageSquare, Heart, Reply, Plus, X, Gamepad2, TreePine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { useState } from "react";

export const DiscussionForum = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [notifications, setNotifications] = useState<{[key: string]: boolean}>({});
  const [discussions, setDiscussions] = useState([
    {
      id: '1',
      title: 'How to identify deepfakes in political videos?',
      preview: 'With the rise of AI-generated content, what are the key indicators we should look for when evaluating political video content?',
      author: 'Sarah Chen',
      replies: 23,
      likes: 45,
      timestamp: '2 hours ago',
      category: 'Video Analysis'
    },
    {
      id: '2',
      title: 'Bias detection in news headlines',
      preview: 'I noticed some patterns in how different news outlets frame the same story. Anyone else exploring bias detection techniques?',
      author: 'Mike Rodriguez',
      replies: 18,
      likes: 32,
      timestamp: '4 hours ago',
      category: 'Text Analysis'
    },
    {
      id: '3',
      title: 'Social media echo chambers - breaking free',
      preview: 'Discussion on strategies to diversify our information sources and break out of algorithmic bubbles.',
      author: 'Alex Morgan',
      replies: 41,
      likes: 67,
      timestamp: '6 hours ago',
      category: 'Media Literacy'
    },
    {
      id: '4',
      title: 'Fact-checking tools comparison',
      preview: 'Has anyone tried comparing different fact-checking platforms? Looking for recommendations on the most reliable ones.',
      author: 'Jordan Kim',
      replies: 15,
      likes: 28,
      timestamp: '1 day ago',
      category: 'Tools & Resources'
    }
  ]);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const userDiscussions = discussions.filter(d => d.author === 'Alex Morgan');

  const discussionsToShow = activeTab === 'all' ? discussions : userDiscussions;

  const toggleNotification = (id: string) => {
    setNotifications(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const createDiscussion = () => {
    if (newTitle.trim() && newDescription.trim()) {
      const newDiscussion = {
        id: (discussions.length + 1).toString(),
        title: newTitle,
        preview: newDescription,
        author: 'Alex Morgan',
        replies: 0,
        likes: 0,
        timestamp: 'Just now',
        category: 'General Discussion'
      };
      setDiscussions([newDiscussion, ...discussions]);
      setNewTitle('');
      setNewDescription('');
      setShowCreateModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-4 flex items-center justify-between">
        <Button
          onClick={() => setLocation('/dashboard')}
          variant="ghost"
          className="p-2"
        >
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </Button>
        <h1 className="font-inter font-bold text-xl text-[#2D3A8C]">
          Discussion Forum
        </h1>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => window.open('/profile', '_blank')}
            variant="ghost"
            size="icon"
            className="p-1"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="p-1"
          >
            <Bell className="w-5 h-5 text-gray-600" />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-4">
        <div className="flex gap-1">
          <Button
            onClick={() => setActiveTab('all')}
            variant="ghost"
            className={`px-4 py-3 font-inter font-medium rounded-none border-b-2 ${
              activeTab === 'all'
                ? 'border-[#2D3A8C] text-[#2D3A8C]'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            All Discussions
          </Button>
          <Button
            onClick={() => setActiveTab('yours')}
            variant="ghost"
            className={`px-4 py-3 font-inter font-medium rounded-none border-b-2 ${
              activeTab === 'yours'
                ? 'border-[#2D3A8C] text-[#2D3A8C]'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Your Discussions ({userDiscussions.length})
          </Button>
        </div>
      </div>

      {/* Discussion List */}
      <div className="p-4 space-y-4 pb-24">
        {discussionsToShow.map((discussion) => (
          <Card key={discussion.id} className="bg-white shadow-sm rounded-[20px] border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <Badge variant="outline" className="rounded-full text-xs font-medium text-[#2D3A8C] border-[#2D3A8C]">
                  {discussion.category}
                </Badge>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleNotification(discussion.id);
                  }}
                  variant="ghost"
                  size="sm"
                  className="p-1 h-8 w-8"
                >
                  {notifications[discussion.id] ? (
                    <Bell className="w-4 h-4 text-[#2D3A8C] fill-current" />
                  ) : (
                    <BellOff className="w-4 h-4 text-gray-400" />
                  )}
                </Button>
              </div>

              <h3 className="font-inter font-semibold text-lg text-gray-900 mb-2 leading-tight">
                {discussion.title}
              </h3>

              <p className="text-sm text-gray-600 font-inter leading-relaxed mb-4">
                {discussion.preview}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="font-inter">by {discussion.author}</span>
                  <span className="font-inter">{discussion.timestamp}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600 font-inter">{discussion.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Reply className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600 font-inter">{discussion.replies}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="outline" className="border-[#2ECC71] text-[#2ECC71] hover:bg-[#2ECC71] hover:text-white rounded-[8px]">
                  <Heart className="w-4 h-4 mr-1" />
                  Like
                </Button>
                <Button size="sm" variant="outline" className="border-[#2D3A8C] text-[#2D3A8C] hover:bg-[#2D3A8C] hover:text-white rounded-[8px]">
                  <Reply className="w-4 h-4 mr-1" />
                  Reply
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Floating Create Button */}
      <Button
        onClick={() => setShowCreateModal(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-[#2D3A8C] hover:bg-[#1e2761] text-white rounded-full shadow-lg flex items-center justify-center"
      >
        <Plus className="w-6 h-6" />
      </Button>

      {/* Create Discussion Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-inter font-bold text-xl text-[#2D3A8C]">Create New Discussion</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-inter font-medium text-gray-700 mb-1 block">Topic Title</label>
              <Input
                placeholder="What would you like to discuss?"
                className="rounded-[12px]"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-inter font-medium text-gray-700 mb-1 block">Description</label>
              <Textarea
                placeholder="Provide more details about your discussion topic..."
                className="rounded-[12px] min-h-[100px]"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
              />
            </div>
            {/* Category removed as per requirement */}
            <div className="flex gap-2 pt-2">
              <Button
                onClick={() => setShowCreateModal(false)}
                variant="outline"
                className="flex-1 rounded-[12px]"
              >
                Cancel
              </Button>
              <Button
                onClick={createDiscussion}
                className="flex-1 bg-[#2D3A8C] hover:bg-[#1e2761] text-white rounded-[12px]"
              >
                Create
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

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
            className="flex flex-col items-center gap-1 p-2 rounded-[12px] bg-[#2ECC71]/10"
          >
            <MessageSquare className="w-5 h-5 text-[#2ECC71]" />
            <span className="text-xs font-inter text-[#2ECC71]">Discussion</span>
          </Button>
        </div>
      </div>
    </div>
  );
};