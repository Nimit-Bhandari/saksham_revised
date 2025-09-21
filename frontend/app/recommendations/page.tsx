"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Brain,
  Mic,
  Search,
  MapPin,
  Clock,
  DollarSign,
  Star,
  ChevronDown,
  ChevronUp,
  Briefcase,
  CheckCircle,
  X,
  SlidersHorizontal,
} from "lucide-react"
import Link from "next/link"

const internships = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "TechCorp Solutions",
    location: "Bangalore, Karnataka",
    stipend: "₹25,000",
    duration: "3 months",
    workMode: "Hybrid",
    matchScore: 92,
    skills: ["React", "JavaScript", "CSS", "TypeScript"],
    requiredSkills: ["React", "JavaScript", "CSS"],
    missingSkills: ["TypeScript"],
    logo: "TC",
    description: "Work on cutting-edge web applications using modern React frameworks.",
    whyRecommended: ["Strong match in React skills", "Location preference match", "Similar past projects"],
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Digital Marketing Intern",
    company: "GrowthLabs",
    location: "Mumbai, Maharashtra",
    stipend: "₹20,000",
    duration: "4 months",
    workMode: "Remote",
    matchScore: 88,
    skills: ["Social Media", "Analytics", "Content Marketing", "SEO"],
    requiredSkills: ["Social Media", "Analytics"],
    missingSkills: ["SEO"],
    logo: "GL",
    description: "Drive digital marketing campaigns and analyze performance metrics.",
    whyRecommended: ["Marketing background match", "Remote work preference", "Growth-focused role"],
    posted: "1 day ago",
  },
  {
    id: 3,
    title: "Data Analyst Intern",
    company: "DataViz Inc",
    location: "Hyderabad, Telangana",
    stipend: "₹30,000",
    duration: "6 months",
    workMode: "On-site",
    matchScore: 85,
    skills: ["Python", "SQL", "Excel", "Tableau"],
    requiredSkills: ["Python", "SQL"],
    missingSkills: ["Tableau"],
    logo: "DV",
    description: "Analyze large datasets and create insightful visualizations.",
    whyRecommended: ["Strong analytical skills", "Python proficiency", "Data science interest"],
    posted: "3 days ago",
  },
  {
    id: 4,
    title: "UI/UX Design Intern",
    company: "DesignStudio",
    location: "Delhi, Delhi",
    stipend: "₹22,000",
    duration: "3 months",
    workMode: "Hybrid",
    matchScore: 82,
    skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
    requiredSkills: ["Figma", "User Research"],
    missingSkills: ["Adobe XD"],
    logo: "DS",
    description: "Design user-centered digital experiences for mobile and web.",
    whyRecommended: ["Design portfolio match", "User research experience", "Creative background"],
    posted: "1 week ago",
  },
  {
    id: 5,
    title: "Content Writing Intern",
    company: "ContentCraft",
    location: "Pune, Maharashtra",
    stipend: "₹18,000",
    duration: "2 months",
    workMode: "Remote",
    matchScore: 78,
    skills: ["Content Writing", "SEO", "Social Media", "Research"],
    requiredSkills: ["Content Writing", "Research"],
    missingSkills: ["SEO"],
    logo: "CC",
    description: "Create engaging content for blogs, social media, and marketing materials.",
    whyRecommended: ["Writing skills match", "Communication strength", "Creative interests"],
    posted: "5 days ago",
  },
  {
    id: 6,
    title: "Business Analyst Intern",
    company: "ConsultPro",
    location: "Chennai, Tamil Nadu",
    stipend: "₹28,000",
    duration: "4 months",
    workMode: "On-site",
    matchScore: 80,
    skills: ["Business Analysis", "Excel", "PowerPoint", "Process Mapping"],
    requiredSkills: ["Business Analysis", "Excel"],
    missingSkills: ["Process Mapping"],
    logo: "CP",
    description: "Support business process improvement and strategic analysis projects.",
    whyRecommended: ["Analytical thinking", "Business acumen", "Problem-solving skills"],
    posted: "4 days ago",
  },
]

const locations = ["All Locations", "Bangalore", "Mumbai", "Delhi", "Hyderabad", "Pune", "Chennai"]
const durations = ["All Durations", "1-2 months", "3-4 months", "5-6 months", "6+ months"]
const workModes = ["All Modes", "Remote", "Hybrid", "On-site"]
const stipendRanges = ["All Stipends", "₹0-15k", "₹15k-25k", "₹25k-35k", "₹35k+"]

export default function RecommendationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isVoiceActive, setIsVoiceActive] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [expandedCard, setExpandedCard] = useState<number | null>(null)
  const [savedInternships, setSavedInternships] = useState<number[]>([])

  const [filters, setFilters] = useState({
    location: "All Locations",
    duration: "All Durations",
    workMode: "All Modes",
    stipend: "All Stipends",
    skills: [] as string[],
  })

  const [sortBy, setSortBy] = useState("Best Match")

  const handleVoiceSearch = () => {
    setIsVoiceActive(!isVoiceActive)
  }

  const toggleSaved = (internshipId: number) => {
    setSavedInternships((prev) =>
      prev.includes(internshipId) ? prev.filter((id) => id !== internshipId) : [...prev, internshipId],
    )
  }

  const toggleExpanded = (internshipId: number) => {
    setExpandedCard(expandedCard === internshipId ? null : internshipId)
  }

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "bg-accent/10 text-accent border-accent/20"
    if (score >= 85) return "bg-primary/10 text-primary border-primary/20"
    return "bg-secondary/10 text-secondary border-secondary/20"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Saksham</h1>
                <p className="text-xs text-muted-foreground">AI Career Navigator</p>
              </div>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by role, company, skills, or location..."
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
              {isVoiceActive && (
                <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <p className="text-sm text-primary text-center">
                    🎤 Listening... Try saying "Show me frontend internships in Bangalore"
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">PS</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80">
            <Card className="sticky top-24">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Filters</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setShowFilters(!showFilters)} className="lg:hidden">
                    <SlidersHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className={`space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Location</label>
                  <select
                    className="w-full p-2 border border-border rounded-md bg-background text-sm"
                    value={filters.location}
                    onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))}
                  >
                    {locations.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Duration</label>
                  <select
                    className="w-full p-2 border border-border rounded-md bg-background text-sm"
                    value={filters.duration}
                    onChange={(e) => setFilters((prev) => ({ ...prev, duration: e.target.value }))}
                  >
                    {durations.map((duration) => (
                      <option key={duration} value={duration}>
                        {duration}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Work Mode</label>
                  <select
                    className="w-full p-2 border border-border rounded-md bg-background text-sm"
                    value={filters.workMode}
                    onChange={(e) => setFilters((prev) => ({ ...prev, workMode: e.target.value }))}
                  >
                    {workModes.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Stipend Range</label>
                  <select
                    className="w-full p-2 border border-border rounded-md bg-background text-sm"
                    value={filters.stipend}
                    onChange={(e) => setFilters((prev) => ({ ...prev, stipend: e.target.value }))}
                  >
                    {stipendRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">Skills</label>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {[
                      "React",
                      "JavaScript",
                      "Python",
                      "Java",
                      "UI/UX",
                      "Marketing",
                      "Data Analysis",
                      "Content Writing",
                    ].map((skill) => (
                      <div key={skill} className="flex items-center space-x-2">
                        <Checkbox
                          id={skill}
                          checked={filters.skills.includes(skill)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFilters((prev) => ({ ...prev, skills: [...prev.skills, skill] }))
                            } else {
                              setFilters((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }))
                            }
                          }}
                        />
                        <label htmlFor={skill} className="text-sm text-foreground cursor-pointer">
                          {skill}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button variant="outline" className="w-full bg-transparent" size="sm">
                  <X className="w-4 h-4 mr-2" />
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Recommended Internships</h1>
                <p className="text-muted-foreground">{internships.length} opportunities found • Personalized for you</p>
              </div>

              <div className="flex items-center space-x-4">
                <select
                  className="p-2 border border-border rounded-md bg-background text-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="Best Match">Best Match</option>
                  <option value="Latest">Latest</option>
                  <option value="Stipend High to Low">Stipend: High to Low</option>
                  <option value="Stipend Low to High">Stipend: Low to High</option>
                </select>
              </div>
            </div>

            {/* Internship Cards */}
            <div className="space-y-6">
              {internships.map((internship) => (
                <Card key={internship.id} className="hover:shadow-lg transition-all duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-primary font-bold text-lg">{internship.logo}</span>
                        </div>

                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-lg font-semibold text-foreground mb-1">{internship.title}</h3>
                              <p className="text-muted-foreground mb-2">{internship.company}</p>
                              <p className="text-sm text-muted-foreground">{internship.description}</p>
                            </div>

                            <div className="flex items-center space-x-2 ml-4">
                              <Badge className={`${getMatchScoreColor(internship.matchScore)} border`}>
                                {internship.matchScore}% Match
                              </Badge>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleSaved(internship.id)}
                                className="p-2"
                              >
                                <Star
                                  className={`w-4 h-4 ${
                                    savedInternships.includes(internship.id)
                                      ? "fill-secondary text-secondary"
                                      : "text-muted-foreground"
                                  }`}
                                />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Key Details */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-2" />
                        {internship.location}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <DollarSign className="w-4 h-4 mr-2" />
                        {internship.stipend}/month
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-2" />
                        {internship.duration}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Briefcase className="w-4 h-4 mr-2" />
                        {internship.workMode}
                      </div>
                    </div>

                    {/* Skills Match */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium text-foreground">Skills Analysis</h4>
                        {internship.missingSkills.length > 0 && (
                          <Button variant="ghost" size="sm" asChild className="text-xs h-auto p-1">
                            <Link
                              href={`/skills?focus=${internship.missingSkills.join(",")}&internship=${internship.title}`}
                            >
                              <Brain className="w-3 h-3 mr-1" />
                              Develop Skills
                            </Link>
                          </Button>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {internship.requiredSkills.map((skill) => (
                          <Badge key={skill} variant="default" className="text-xs">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            {skill}
                          </Badge>
                        ))}
                        {internship.missingSkills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs border-secondary text-secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      {internship.missingSkills.length > 0 && (
                        <p className="text-xs text-muted-foreground mt-2">
                          💡 You're missing {internship.missingSkills.length} skill
                          {internship.missingSkills.length > 1 ? "s" : ""} for this role.
                          <Link
                            href={`/skills?focus=${internship.missingSkills.join(",")}&internship=${internship.title}`}
                            className="text-primary hover:underline ml-1"
                          >
                            Start learning now →
                          </Link>
                        </p>
                      )}
                    </div>

                    {/* Expandable Section */}
                    {expandedCard === internship.id && (
                      <div className="border-t border-border pt-4 mb-4">
                        <div className="mb-4">
                          <h4 className="font-medium text-foreground mb-2 flex items-center">
                            <Brain className="w-4 h-4 mr-2 text-primary" />
                            Why this internship is recommended for you:
                          </h4>
                          <ul className="space-y-1">
                            {internship.whyRecommended.map((reason, index) => (
                              <li key={index} className="text-sm text-muted-foreground flex items-center">
                                <CheckCircle className="w-3 h-3 mr-2 text-accent" />
                                {reason}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <h5 className="font-medium text-foreground mb-2">Skills you have:</h5>
                            <div className="flex flex-wrap gap-1">
                              {internship.requiredSkills.map((skill) => (
                                <Badge key={skill} variant="default" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h5 className="font-medium text-foreground mb-2">Skills to develop:</h5>
                            <div className="flex flex-wrap gap-1 mb-2">
                              {internship.missingSkills.map((skill) => (
                                <Badge key={skill} variant="outline" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                            {internship.missingSkills.length > 0 && (
                              <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                                <Link
                                  href={`/skills?focus=${internship.missingSkills.join(",")}&internship=${internship.title}`}
                                >
                                  <Brain className="w-4 h-4 mr-2" />
                                  Start Learning These Skills
                                </Link>
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Button asChild>
                          <Link href={`/internship/${internship.id}`}>Apply Now</Link>
                        </Button>
                        <Button variant="outline" asChild>
                          <Link href={`/internship/${internship.id}`}>Learn More</Link>
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => toggleExpanded(internship.id)}>
                          {expandedCard === internship.id ? (
                            <>
                              <ChevronUp className="w-4 h-4 mr-1" />
                              Less Details
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-4 h-4 mr-1" />
                              More Details
                            </>
                          )}
                        </Button>
                      </div>

                      <div className="text-xs text-muted-foreground">Posted {internship.posted}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <Button variant="outline" size="lg">
                Load More Internships
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
