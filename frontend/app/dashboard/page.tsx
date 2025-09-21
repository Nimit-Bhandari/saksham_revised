"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Brain,
  Mic,
  Search,
  Bell,
  User,
  MapPin,
  Clock,
  DollarSign,
  TrendingUp,
  BookOpen,
  MessageCircle,
  Star,
  ChevronRight,
  Target,
  Briefcase,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Import your API functions
import { getUserProfile } from "@/lib/api";

const recentRecommendations = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "TechCorp Solutions",
    location: "Bangalore, Karnataka",
    stipend: "₹25,000",
    duration: "3 months",
    matchScore: 92,
    skills: ["React", "JavaScript", "CSS"],
    logo: "TC",
  },
  {
    id: 2,
    title: "Digital Marketing Intern",
    company: "GrowthLabs",
    location: "Mumbai, Maharashtra",
    stipend: "₹20,000",
    duration: "4 months",
    matchScore: 88,
    skills: ["Social Media", "Analytics", "Content"],
    logo: "GL",
  },
  {
    id: 3,
    title: "Data Analyst Intern",
    company: "DataViz Inc",
    location: "Hyderabad, Telangana",
    stipend: "₹30,000",
    duration: "6 months",
    matchScore: 85,
    skills: ["Python", "SQL", "Excel"],
    logo: "DV",
  },
];

const learningPath = [
  {
    skill: "Advanced React",
    progress: 60,
    course: "React Mastery Course",
    platform: "SWAYAM",
    color: "bg-primary",
  },
  {
    skill: "UI/UX Design",
    progress: 30,
    course: "Design Fundamentals",
    platform: "NPTEL",
    color: "bg-secondary",
  },
  {
    skill: "Node.js",
    progress: 0,
    course: "Backend Development",
    platform: "SWAYAM",
    color: "bg-accent",
  },
];

export default function DashboardPage() {
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Add states for user data
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const router = useRouter();

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          router.push("/auth/login");
          return;
        }

        const userData = await getUserProfile(token);
        setUser(userData);
        setError("");
      } catch (err) {
        console.error("Failed to fetch user data:", err);
        setError("Failed to load user data");
        // If token is invalid, redirect to login
        localStorage.removeItem("token");
        router.push("/auth/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  const handleVoiceSearch = () => {
    setIsVoiceActive(!isVoiceActive);
    // Voice search implementation would go here
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/auth/login");
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <Brain className="w-5 h-5 text-primary-foreground" />
          </div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  // Get user initials for avatar
  const getInitials = (name) => {
    return name?.split(" ").map(n => n[0]).join("").toUpperCase() || "U";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Saksham</h1>
                <p className="text-xs text-muted-foreground">AI Career Navigator</p>
              </div>
            </Link>

            {/* Voice Search Bar */}
            <div className="flex-1 max-w-2xl mx-8 hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search internships, companies, or ask me anything..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-12"
                />
                <Button
                  size="sm"
                  variant={isVoiceActive ? "default" : "ghost"}
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                  onClick={handleVoiceSearch}
                >
                  <Mic className={`w-4 h-4 ${isVoiceActive ? "animate-pulse" : ""}`} />
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">3</Badge>
              </Button>

              <div className="relative group">
                <Button variant="ghost" size="sm" className="flex items-center space-x-2" onClick={handleLogout}>
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                      {getInitials(user?.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline text-sm">{user?.name || "User"}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-4">
                <nav className="space-y-2">
                  <Button variant="default" className="w-full justify-start">
                    <Target className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/recommendations">
                      <Star className="w-4 h-4 mr-2" />
                      Recommendations
                    </Link>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/applications">
                      <Briefcase className="w-4 h-4 mr-2" />
                      Applications
                    </Link>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/messages">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Messages
                    </Link>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/profile">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </Link>
                  </Button>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Welcome Section */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">
                    Welcome back, {user?.name || "User"}!
                  </h1>
                  <p className="text-muted-foreground flex items-center mt-1">
                    <MapPin className="w-4 h-4 mr-1" />
                    {user?.location || "Location not set"}
                  </p>
                </div>
                <Badge variant="secondary" className="text-sm">
                  Profile 85% Complete
                </Badge>
              </div>

              {/* Stats Cards */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Applications Sent</p>
                        <p className="text-2xl font-bold text-foreground">5</p>
                      </div>
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Briefcase className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Responses Received</p>
                        <p className="text-2xl font-bold text-foreground">2</p>
                      </div>
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                        <MessageCircle className="w-6 h-6 text-accent" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Match Score Avg</p>
                        <p className="text-2xl font-bold text-foreground">88%</p>
                      </div>
                      <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-secondary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Main CTA */}
              <Card className="bg-gradient-to-r from-primary/10 via-secondary/5 to-accent/10 border-0">
                <CardContent className="p-8 text-center">
                  <h2 className="text-2xl font-bold text-foreground mb-2">Ready to Find Your Next Opportunity?</h2>
                  <p className="text-muted-foreground mb-6">
                    Discover personalized internship recommendations powered by AI
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="text-lg px-8" asChild>
                      <Link href="/recommendations">
                        <Mic className="w-5 h-5 mr-2" />
                        Find Internships with Voice
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
                      <Link href="/recommendations">
                        Browse All Opportunities
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Recommendations */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Recent Recommendations</h2>
                <Button variant="outline" asChild>
                  <Link href="/recommendations">
                    View All
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {recentRecommendations.map((internship) => (
                  <Card key={internship.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <span className="text-primary font-semibold text-sm">{internship.logo}</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground text-sm">{internship.title}</h3>
                            <p className="text-muted-foreground text-xs">{internship.company}</p>
                          </div>
                        </div>
                        <Badge
                          variant="secondary"
                          className={`text-xs ${
                            internship.matchScore >= 90
                              ? "bg-accent/10 text-accent"
                              : internship.matchScore >= 85
                                ? "bg-primary/10 text-primary"
                                : "bg-secondary/10 text-secondary"
                          }`}
                        >
                          {internship.matchScore}% Match
                        </Badge>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3 mr-1" />
                          {internship.location}
                        </div>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <DollarSign className="w-3 h-3 mr-1" />
                            {internship.stipend}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {internship.duration}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {internship.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1" asChild>
                          <Link href={`/internship/${internship.id}`}>Apply Now</Link>
                        </Button>
                        <Button size="sm" variant="outline">
                          <Star className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Learning Path */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Your Learning Path</h2>
                <Button variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Skill
                </Button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {learningPath.map((item, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-foreground">{item.skill}</h3>
                        <Badge variant="outline" className="text-xs">
                          {item.progress}%
                        </Badge>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-muted-foreground mb-2">
                          <span>Progress</span>
                          <span>{item.progress}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className={`${item.color} h-2 rounded-full transition-all`}
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">{item.course}</p>
                        <p className="text-xs text-muted-foreground">{item.platform}</p>
                        <Button size="sm" variant="outline" className="w-full bg-transparent">
                          <BookOpen className="w-3 h-3 mr-2" />
                          Continue Learning
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
  