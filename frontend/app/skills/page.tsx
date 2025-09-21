"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  Brain,
  Bell,
  Target,
  Star,
  TrendingUp,
  Award,
  BookOpen,
  Play,
  Clock,
  Zap,
  Trophy,
  MessageCircle,
  Briefcase,
  User,
  Mic,
  Edit,
  CheckCircle,
  ExternalLink,
  Download,
} from "lucide-react"
import Link from "next/link"
import { UserAvatar } from "@/components/user-avatar"

const skillCategories = [
  {
    name: "Technical Skills",
    skills: [
      { name: "JavaScript", level: 85, target: 90, trend: "up" },
      { name: "React", level: 80, target: 95, trend: "up" },
      { name: "Python", level: 70, target: 85, trend: "up" },
      { name: "Node.js", level: 65, target: 80, trend: "stable" },
      { name: "Machine Learning", level: 45, target: 75, trend: "up" },
    ],
  },
  {
    name: "Soft Skills",
    skills: [
      { name: "Communication", level: 75, target: 85, trend: "up" },
      { name: "Leadership", level: 60, target: 80, trend: "up" },
      { name: "Problem Solving", level: 80, target: 90, trend: "stable" },
      { name: "Teamwork", level: 85, target: 90, trend: "up" },
    ],
  },
]

const assessments = [
  {
    id: 1,
    title: "JavaScript Fundamentals",
    duration: "15 min",
    difficulty: "Intermediate",
    questions: 20,
    type: "Multiple Choice",
    completed: false,
  },
  {
    id: 2,
    title: "React Component Design",
    duration: "30 min",
    difficulty: "Advanced",
    questions: 15,
    type: "Coding Challenge",
    completed: false,
  },
  {
    id: 3,
    title: "Communication Skills",
    duration: "10 min",
    difficulty: "Beginner",
    questions: 12,
    type: "Scenario Based",
    completed: true,
    score: 85,
  },
]

const learningPaths = [
  {
    id: 1,
    title: "Full Stack Web Developer",
    description: "Complete roadmap from frontend to backend development",
    duration: "6 months",
    courses: 12,
    progress: 35,
    skills: ["JavaScript", "React", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    title: "Data Science Fundamentals",
    description: "Learn data analysis, visualization, and machine learning",
    duration: "4 months",
    courses: 8,
    progress: 15,
    skills: ["Python", "Pandas", "Machine Learning", "Statistics"],
  },
]

const trendingSkills = [
  { name: "Artificial Intelligence", demand: 95, salaryImpact: "+40%" },
  { name: "Cloud Computing", demand: 90, salaryImpact: "+35%" },
  { name: "Cybersecurity", demand: 85, salaryImpact: "+30%" },
  { name: "Data Science", demand: 88, salaryImpact: "+45%" },
]

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState("Technical Skills")
  const [isVoiceAssessment, setIsVoiceAssessment] = useState(false)
  const [focusedSkills, setFocusedSkills] = useState<string[]>([])
  const [internshipContext, setInternshipContext] = useState<string>("")
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isEditingSkill, setIsEditingSkill] = useState<string | null>(null)
  const [skillEditValue, setSkillEditValue] = useState("")
  const [isAssessmentStarted, setIsAssessmentStarted] = useState(false)
  const [currentAssessment, setCurrentAssessment] = useState<any>(null)

  const searchParams = useSearchParams()

  useEffect(() => {
    const focus = searchParams.get("focus")
    const internship = searchParams.get("internship")

    if (focus) {
      setFocusedSkills(focus.split(","))
      setActiveTab("learning") // Switch to learning paths tab
    }
    if (internship) {
      setInternshipContext(internship)
    }
  }, [searchParams.get("focus"), searchParams.get("internship")])

  const startVoiceAssessment = () => {
    setIsVoiceAssessment(true)
    setTimeout(() => {
      setIsVoiceAssessment(false)
      // Mock voice update
      alert("Voice input received: 'Update my JavaScript skill to 90%'")
    }, 3000)
  }

  const startAssessment = (assessment: any) => {
    setCurrentAssessment(assessment)
    setIsAssessmentStarted(true)
    setTimeout(() => {
      setIsAssessmentStarted(false)
      setCurrentAssessment(null)
      // Mock completion
      alert(`Assessment "${assessment.title}" completed! Score: ${Math.floor(Math.random() * 20) + 80}%`)
    }, 5000)
  }

  const startSkillEdit = (skillName: string, currentLevel: number) => {
    setIsEditingSkill(skillName)
    setSkillEditValue(currentLevel.toString())
  }

  const saveSkillEdit = () => {
    setIsEditingSkill(null)
    alert(`Skill level updated to ${skillEditValue}%`)
  }

  const startLearningPath = (pathId: number) => {
    alert(`Starting learning path ${pathId}. Redirecting to first course...`)
  }

  const browseCourses = (platform: string) => {
    window.open(platform === "SWAYAM" ? "https://swayam.gov.in/" : "https://nptel.ac.in/", "_blank")
  }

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
              <UserAvatar />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {focusedSkills.length > 0 && (
          <Card className="mb-6 border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Skills Development for {internshipContext}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Focus on these skills to improve your match for this internship:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {focusedSkills.map((skill) => (
                      <Badge key={skill} variant="default" className="bg-primary text-primary-foreground">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button onClick={() => setFocusedSkills([])}>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Got it
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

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
                    <BookOpen className="w-4 h-4 mr-2" />
                    Skills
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
            {/* Skills Overview Header */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-8 h-8 text-yellow-500" />
                    <div>
                      <p className="text-2xl font-bold text-foreground">15</p>
                      <p className="text-sm text-muted-foreground">Skills Mastered</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <Zap className="w-8 h-8 text-blue-500" />
                    <div>
                      <p className="text-2xl font-bold text-foreground">7</p>
                      <p className="text-sm text-muted-foreground">Days Streak</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <Award className="w-8 h-8 text-green-500" />
                    <div>
                      <p className="text-2xl font-bold text-foreground">3</p>
                      <p className="text-sm text-muted-foreground">Certificates</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-8 h-8 text-orange-500" />
                    <div>
                      <p className="text-2xl font-bold text-foreground">85%</p>
                      <p className="text-sm text-muted-foreground">Profile Strength</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                <TabsTrigger value="assessment">Assessment</TabsTrigger>
                <TabsTrigger value="learning">Learning Paths</TabsTrigger>
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="progress">Progress</TabsTrigger>
              </TabsList>

              {/* Skills Dashboard */}
              <TabsContent value="dashboard" className="space-y-6">
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Skills Overview */}
                  <div className="lg:col-span-2 space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          Skill Categories
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={startVoiceAssessment}
                            disabled={isVoiceAssessment}
                            className={isVoiceAssessment ? "animate-pulse" : ""}
                          >
                            <Mic className="w-4 h-4 mr-2" />
                            {isVoiceAssessment ? "Listening..." : "Voice Update"}
                          </Button>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          {skillCategories.map((category) => (
                            <div key={category.name}>
                              <h3 className="font-semibold text-foreground mb-3">{category.name}</h3>
                              <div className="space-y-3">
                                {category.skills.map((skill) => (
                                  <div key={skill.name} className="space-y-2">
                                    <div className="flex items-center justify-between">
                                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                                      <div className="flex items-center space-x-2">
                                        {isEditingSkill === skill.name ? (
                                          <div className="flex items-center space-x-2">
                                            <Input
                                              type="number"
                                              min="0"
                                              max="100"
                                              value={skillEditValue}
                                              onChange={(e) => setSkillEditValue(e.target.value)}
                                              className="w-16 h-6 text-xs"
                                            />
                                            <Button size="sm" onClick={saveSkillEdit} className="h-6 px-2 text-xs">
                                              Save
                                            </Button>
                                          </div>
                                        ) : (
                                          <>
                                            <span className="text-sm text-muted-foreground">{skill.level}%</span>
                                            {skill.trend === "up" && <TrendingUp className="w-4 h-4 text-green-500" />}
                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              className="h-6 w-6 p-0"
                                              onClick={() => startSkillEdit(skill.name, skill.level)}
                                            >
                                              <Edit className="w-3 h-3" />
                                            </Button>
                                          </>
                                        )}
                                      </div>
                                    </div>
                                    <Progress value={skill.level} className="h-2" />
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                      <span>Current: {skill.level}%</span>
                                      <span>Target: {skill.target}%</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Trending Skills */}
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Skills in Demand</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {trendingSkills.map((skill) => (
                            <div key={skill.name} className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-foreground">{skill.name}</span>
                                <Badge variant="secondary" className="text-xs">
                                  {skill.salaryImpact}
                                </Badge>
                              </div>
                              <Progress value={skill.demand} className="h-2" />
                              <p className="text-xs text-muted-foreground">Demand: {skill.demand}%</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => setActiveTab("assessment")}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Take Quick Assessment
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => setActiveTab("courses")}
                        >
                          <BookOpen className="w-4 h-4 mr-2" />
                          Browse Courses
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => setActiveTab("learning")}
                        >
                          <Target className="w-4 h-4 mr-2" />
                          Set Learning Goals
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Assessment Tab */}
              <TabsContent value="assessment" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      Available Assessments
                      <Button variant="outline" onClick={() => alert("AI Assessment coming soon!")}>
                        <Brain className="w-4 h-4 mr-2" />
                        AI Assessment
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {isAssessmentStarted && currentAssessment && (
                      <Card className="mb-6 border-primary bg-primary/5">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-foreground">Assessment in Progress</h3>
                              <p className="text-sm text-muted-foreground">
                                {currentAssessment.title} - Question 5 of {currentAssessment.questions}
                              </p>
                            </div>
                            <div className="animate-pulse">
                              <Clock className="w-6 h-6 text-primary" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    <div className="grid md:grid-cols-2 gap-4">
                      {assessments.map((assessment) => (
                        <Card key={assessment.id} className="border">
                          <CardContent className="p-4">
                            <div className="space-y-3">
                              <div className="flex items-start justify-between">
                                <h3 className="font-semibold text-foreground">{assessment.title}</h3>
                                {assessment.completed && <Badge variant="secondary">Completed</Badge>}
                              </div>

                              <div className="space-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center space-x-4">
                                  <span className="flex items-center">
                                    <Clock className="w-4 h-4 mr-1" />
                                    {assessment.duration}
                                  </span>
                                  <Badge variant="outline">{assessment.difficulty}</Badge>
                                </div>
                                <p>
                                  {assessment.questions} questions • {assessment.type}
                                </p>
                                {assessment.completed && assessment.score && (
                                  <p className="text-green-600 font-medium">Score: {assessment.score}%</p>
                                )}
                              </div>

                              <div className="flex space-x-2">
                                <Button
                                  className="flex-1"
                                  variant={assessment.completed ? "outline" : "default"}
                                  onClick={() => startAssessment(assessment)}
                                  disabled={isAssessmentStarted}
                                >
                                  {assessment.completed ? "Retake" : "Start"}
                                </Button>
                                <Button variant="outline" size="sm" onClick={startVoiceAssessment}>
                                  <Mic className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Learning Paths Tab */}
              <TabsContent value="learning" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Personalized Learning Paths</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {learningPaths.map((path) => (
                        <Card key={path.id} className="border">
                          <CardContent className="p-6">
                            <div className="space-y-4">
                              <div className="flex items-start justify-between">
                                <div className="space-y-2">
                                  <h3 className="text-lg font-semibold text-foreground">{path.title}</h3>
                                  <p className="text-muted-foreground">{path.description}</p>
                                </div>
                                <Badge variant="outline">{path.duration}</Badge>
                              </div>

                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <span className="flex items-center">
                                  <BookOpen className="w-4 h-4 mr-1" />
                                  {path.courses} courses
                                </span>
                                <span>{path.progress}% complete</span>
                              </div>

                              <Progress value={path.progress} className="h-2" />

                              <div className="flex flex-wrap gap-2">
                                {path.skills.map((skill) => (
                                  <Badge
                                    key={skill}
                                    variant={focusedSkills.includes(skill) ? "default" : "secondary"}
                                    className="text-xs"
                                  >
                                    {skill}
                                  </Badge>
                                ))}
                              </div>

                              <Button className="w-full" onClick={() => startLearningPath(path.id)}>
                                {path.progress > 0 ? "Continue Learning" : "Start Learning Path"}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Courses Tab */}
              <TabsContent value="courses" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Government Course Integration</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <Card className="border">
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-blue-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-foreground">SWAYAM Courses</h3>
                                <p className="text-sm text-muted-foreground">
                                  Free online courses by Government of India
                                </p>
                              </div>
                            </div>
                            <Button className="w-full" onClick={() => browseCourses("SWAYAM")}>
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Browse SWAYAM Courses
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border">
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <Award className="w-6 h-6 text-green-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-foreground">NPTEL</h3>
                                <p className="text-sm text-muted-foreground">Technical courses by IITs and IISc</p>
                              </div>
                            </div>
                            <Button className="w-full" onClick={() => browseCourses("NPTEL")}>
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Browse NPTEL Courses
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {focusedSkills.length > 0 && (
                      <Card className="mt-6 border-primary/20">
                        <CardHeader>
                          <CardTitle className="text-lg">Recommended Courses for Your Goals</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {focusedSkills.map((skill) => (
                              <div key={skill} className="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                  <h4 className="font-medium text-foreground">{skill} Fundamentals</h4>
                                  <p className="text-sm text-muted-foreground">
                                    Complete course on {skill} - 4 weeks, Certificate available
                                  </p>
                                </div>
                                <Button size="sm" onClick={() => alert(`Starting ${skill} course...`)}>
                                  <Play className="w-4 h-4 mr-2" />
                                  Start
                                </Button>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Progress Tab */}
              <TabsContent value="progress" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      Learning Analytics
                      <Button variant="outline" size="sm" onClick={() => alert("Downloading progress report...")}>
                        <Download className="w-4 h-4 mr-2" />
                        Export Report
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">This Week</p>
                        <p className="text-2xl font-bold text-foreground">12 hours</p>
                        <p className="text-sm text-muted-foreground">+2 hours from last week</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">Courses Completed</p>
                        <p className="text-2xl font-bold text-foreground">3</p>
                        <p className="text-sm text-muted-foreground">2 in progress</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">Skill Improvements</p>
                        <p className="text-2xl font-bold text-foreground">+15%</p>
                        <p className="text-sm text-muted-foreground">Average this month</p>
                      </div>
                    </div>

                    <div className="mt-8 space-y-6">
                      <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
                      <div className="space-y-3">
                        {[
                          { action: "Completed JavaScript Assessment", time: "2 hours ago", score: "92%" },
                          { action: "Started React Learning Path", time: "1 day ago", progress: "15%" },
                          { action: "Updated Python skill level", time: "3 days ago", change: "+5%" },
                        ].map((activity, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <p className="font-medium text-foreground">{activity.action}</p>
                              <p className="text-sm text-muted-foreground">{activity.time}</p>
                            </div>
                            <Badge variant="secondary">{activity.score || activity.progress || activity.change}</Badge>
                          </div>
                        ))}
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
  )
}
