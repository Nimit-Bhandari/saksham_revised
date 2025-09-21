"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Brain,
  Bell,
  User,
  MapPin,
  Target,
  Briefcase,
  MessageCircle,
  Star,
  Camera,
  Mail,
  Phone,
  GraduationCap,
  Plus,
  X,
  Settings,
  Download,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserAvatar } from "@/components/user-avatar";
import { InlineEditable } from "@/components/inline-editable";

// Import your API functions
import { getUserProfile, updateUserProfile } from "@/lib/api";

export default function ProfilePage() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  
  const router = useRouter();

  // Fetch user profile on component mount
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          router.push("/auth/login");
          return;
        }

        const userData = await getUserProfile(token);
        console.log("Profile data fetched:", userData); // Debug log
        
        // Set profile data with fallbacks for missing fields
        setProfileData({
          name: userData.name || "User",
          email: userData.email || "",
          phone: userData.phone || "",
          location: userData.location || "Location not set",
          status: userData.status || "Student",
          degree: userData.degree || "Degree not specified",
          institution: userData.institution || "Institution not specified",
          yearOfStudy: userData.yearOfStudy || "Year not specified",
          bio: userData.bio || "Bio not added yet. Click to add your bio.",
          skills: userData.skills || [],
          languages: userData.languages || [
            { name: "English", proficiency: "Native" },
            { name: "Hindi", proficiency: "Native" },
          ],
          preferences: userData.preferences || {
            duration: "3-6 months",
            location: "Remote/Hybrid",
            stipend: "₹15,000 - ₹25,000",
            industries: ["Technology"],
          },
        });
        
        setError("");
      } catch (err) {
        console.error("Failed to fetch profile:", err);
        setError("Failed to load profile data");
        // If token is invalid, redirect to login
        localStorage.removeItem("token");
        router.push("/auth/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [router]);

  // Handle field updates and save to backend
  const handleFieldUpdate = async (field, value) => {
    if (!profileData) return;
    
    setSaving(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/auth/login");
        return;
      }

      // Update local state immediately for better UX
      setProfileData((prev) => ({ ...prev, [field]: value }));

      // Prepare update data - only send the field that changed
      const updateData = { [field]: value };
      
      // Send update to backend
      await updateUserProfile(token, updateData);
      console.log(`Auto-saved ${field}:`, value);
      
    } catch (err) {
      console.error("Failed to update profile:", err);
      setError("Failed to save changes");
    } finally {
      setSaving(false);
    }
  };

  const addSkill = async (skill) => {
    if (!profileData || !skill || profileData.skills.includes(skill)) return;
    
    const updatedSkills = [...profileData.skills, skill];
    await handleFieldUpdate("skills", updatedSkills);
  };

  const removeSkill = async (skillToRemove) => {
    if (!profileData) return;
    
    const updatedSkills = profileData.skills.filter((skill) => skill !== skillToRemove);
    await handleFieldUpdate("skills", updatedSkills);
  };

  const getInitials = (name) => {
    return name?.split(" ").map(n => n[0]).join("").toUpperCase() || "U";
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/auth/login");
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <Brain className="w-5 h-5 text-primary-foreground" />
          </div>
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    );
  }

  // Error state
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

  if (!profileData) return null;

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

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">3</Badge>
              </Button>
              
              {/* User Avatar with Logout */}
              <div className="relative group">
                <Button variant="ghost" size="sm" className="flex items-center space-x-2" onClick={handleLogout}>
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                      {getInitials(profileData.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline text-sm">{profileData.name}</span>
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
                  <Button variant="ghost" className="w-full justify-start" asChild>
                    <Link href="/dashboard">
                      <Target className="w-4 h-4 mr-2" />
                      Dashboard
                    </Link>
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
                    <Link href="/mentor">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Mentor Chat
                    </Link>
                  </Button>
                  <Button variant="default" className="w-full justify-start">
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </Button>
                </nav>

                <div className="mt-6 pt-6 border-t">
                  <h3 className="font-medium text-foreground mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <Camera className="w-4 h-4 mr-2" />
                      Update Photo
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Skills
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <Download className="w-4 h-4 mr-2" />
                      Download Resume
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <Settings className="w-4 h-4 mr-2" />
                      Account Settings
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Show saving indicator */}
            {saving && (
              <div className="mb-4 p-2 bg-blue-50 border border-blue-200 rounded text-sm text-blue-700">
                Saving changes...
              </div>
            )}

            {/* Profile Header */}
            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-6">
                    <div className="relative">
                      <Avatar className="w-24 h-24">
                        <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                          {getInitials(profileData.name)}
                        </AvatarFallback>
                      </Avatar>
                      <Button
                        size="sm"
                        variant="outline"
                        className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0 bg-background"
                      >
                        <Camera className="w-3 h-3" />
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <InlineEditable
                        value={profileData.name}
                        onSave={(value) => handleFieldUpdate("name", value)}
                        className="text-3xl font-bold"
                      />
                      <p className="text-muted-foreground flex items-center">
                        <GraduationCap className="w-4 h-4 mr-2" />
                        {profileData.degree} • {profileData.yearOfStudy}
                      </p>
                      <p className="text-muted-foreground flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        <InlineEditable
                          value={profileData.location}
                          onSave={(value) => handleFieldUpdate("location", value)}
                        />
                      </p>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="relative w-20 h-20 mb-2">
                      <svg className="w-20 h-20 transform -rotate-90">
                        <circle
                          cx="40"
                          cy="40"
                          r="36"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="transparent"
                          className="text-muted"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="36"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="transparent"
                          strokeDasharray={`${2 * Math.PI * 36}`}
                          strokeDashoffset={`${2 * Math.PI * 36 * (1 - 0.85)}`}
                          className="text-primary"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold">85%</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">Complete</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
                <TabsTrigger value="applications">Applications</TabsTrigger>
                <TabsTrigger value="privacy">Privacy</TabsTrigger>
              </TabsList>

              {/* Personal Tab */}
              <TabsContent value="personal">
                <Card>
                  <CardContent className="p-8 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Email Address</label>
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                          <InlineEditable
                            value={profileData.email}
                            onSave={(value) => handleFieldUpdate("email", value)}
                            placeholder="Enter email address"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Phone Number</label>
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                          <InlineEditable
                            value={profileData.phone}
                            onSave={(value) => handleFieldUpdate("phone", value)}
                            placeholder="Enter phone number"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">About Me</label>
                      <InlineEditable
                        value={profileData.bio}
                        onSave={(value) => handleFieldUpdate("bio", value)}
                        placeholder="Tell us about yourself..."
                        multiline
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Languages</label>
                      <div className="space-y-2">
                        {profileData.languages.map((lang, index) => (
                          <div key={index} className="flex items-center justify-between p-2 border rounded">
                            <span className="font-medium">{lang.name}</span>
                            <Badge variant="secondary">{lang.proficiency}</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Skills Tab */}
              <TabsContent value="skills">
                <Card>
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-foreground">Skills & Certifications</h2>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          const skill = prompt("Enter new skill:");
                          if (skill) addSkill(skill);
                        }}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Skill
                      </Button>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-foreground mb-3">Technical Skills</h3>
                        <div className="flex flex-wrap gap-2">
                          {profileData.skills.length > 0 ? (
                            profileData.skills.map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-sm group">
                                {skill}
                                <button
                                  onClick={() => removeSkill(skill)}
                                  className="ml-2 hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </Badge>
                            ))
                          ) : (
                            <p className="text-muted-foreground">No skills added yet. Click 'Add Skill' to get started.</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold text-foreground mb-3">Skill Verification</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium">JavaScript</span>
                              <Badge variant="outline" className="bg-green-50 text-green-700">
                                Verified
                              </Badge>
                            </div>
                            <Progress value={85} className="h-2" />
                            <p className="text-sm text-muted-foreground mt-1">Verified by 3 peers</p>
                          </div>
                          <div className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium">React</span>
                              <Badge variant="outline">Pending</Badge>
                            </div>
                            <Progress value={80} className="h-2" />
                            <p className="text-sm text-muted-foreground mt-1">Assessment available</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Preferences Tab */}
              <TabsContent value="preferences">
                <Card>
                  <CardContent className="p-8 space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">Internship Preferences</h2>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Preferred Duration</label>
                        <InlineEditable
                          value={profileData.preferences.duration}
                          onSave={(value) => {
                            const updatedPreferences = { ...profileData.preferences, duration: value };
                            handleFieldUpdate("preferences", updatedPreferences);
                          }}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Work Mode</label>
                        <InlineEditable
                          value={profileData.preferences.location}
                          onSave={(value) => {
                            const updatedPreferences = { ...profileData.preferences, location: value };
                            handleFieldUpdate("preferences", updatedPreferences);
                          }}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Expected Stipend</label>
                        <InlineEditable
                          value={profileData.preferences.stipend}
                          onSave={(value) => {
                            const updatedPreferences = { ...profileData.preferences, stipend: value };
                            handleFieldUpdate("preferences", updatedPreferences);
                          }}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Industry Interests</label>
                        <div className="flex flex-wrap gap-2">
                          {profileData.preferences.industries.map((industry) => (
                            <Badge key={industry} variant="secondary">
                              {industry}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Applications Tab */}
              <TabsContent value="applications">
                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-foreground mb-6">Application History</h2>
                    <div className="space-y-4">
                      <div className="text-center py-8">
                        <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">No applications yet. Start exploring internships!</p>
                        <Button className="mt-4" asChild>
                          <Link href="/recommendations">Browse Internships</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Privacy Tab */}
              <TabsContent value="privacy">
                <Card>
                  <CardContent className="p-8 space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">Privacy & Settings</h2>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">Profile Visibility</h3>
                          <p className="text-sm text-muted-foreground">Control who can see your profile</p>
                        </div>
                        <Badge variant="secondary">Public</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">Email Notifications</h3>
                          <p className="text-sm text-muted-foreground">Receive updates about applications</p>
                        </div>
                        <Badge variant="secondary">Enabled</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">Data Sharing</h3>
                          <p className="text-sm text-muted-foreground">Share profile with recruiters</p>
                        </div>
                        <Badge variant="secondary">Enabled</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
