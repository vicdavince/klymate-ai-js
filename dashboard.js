import { useState } from "react";
import { useLocation } from "wouter";
import { Bell, Leaf, User, LogOut, Plus, MoreVertical, ChevronRight, Trophy } from "lucide-react";
// Firebase imports - uncomment when ready to use
// import { logOut } from "../firebase";
// import { useAuth } from "../hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatsCard from "@/components/ui/stats-card";
import AgentCard from "@/components/ui/agent-card";
import ActivityItem from "@/components/ui/activity-item";
import QuickActionButton from "@/components/ui/quick-action-button";
import ChatInterface from "@/components/ui/chat-interface";
import StreakCard from "@/components/ui/streak-card";
import StreakStats from "@/components/ui/streak-stats";
import AchievementModal from "@/components/ui/achievement-modal";
import { useStreaks } from "../hooks/useStreaks";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAchievementModalOpen, setIsAchievementModalOpen] = useState(false);
  
  // Streaks functionality
  const {
    streakData,
    loading: streaksLoading,
    recordActivity,
    getStreakStatus,
    getAchievements,
    isActiveToday
  } = useStreaks();

  // TODO: Uncomment when Firebase auth is configured
  // const { user, loading } = useAuth();

  const handleLogout = async () => {
    // TODO: Uncomment when Firebase auth is configured
    /*
    try {
      await logOut();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
    */
    
    // Temporary direct navigation - remove when Firebase is ready
    navigate("/login");
  };

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
    // Record activity when user interacts with chat
    if (!isChatOpen) {
      recordActivity('chat');
    }
  };

  const handleRecordActivity =