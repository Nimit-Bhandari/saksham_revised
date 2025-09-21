"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  MapPin,
  Clock,
  DollarSign,
  ArrowLeft,
  Share2,
  Bookmark,
  CheckCircle,
  XCircle,
  ExternalLink,
  Users,
  MessageCircle,
  Building,
} from "lucide-react"
import Link from "next/link"

// Mock data - in real app this would come from API based on [id]
const internshipData = {
  id: 1,
  title: "Frontend Developer Intern",
  company: "TechCorp Solutions",
  location: "Bangalore, Karnataka",
  stipend: "₹25,000",
  duration: "3 months",
  matchScore: 92,
  logo: "TC",
  description:
    "Join our dynamic frontend team and work on cutting-edge web applications using React, TypeScript, and modern development tools. You'll collaborate with senior developers and contribute to real projects that impact thousands of users.",
  requirements: {
    skills: {
      required: ["JavaScript", "React", "HTML", "CSS"],
      preferred: ["TypeScript", "Node.js", "Git", "Figma"],
    },
    education: "Bachelor's degree in Computer Science or related field",
    experience: "0-1 years of experience or relevant projects",
  },
  userSkills: ["JavaScript", "React", "HTML", "CSS", "Python"],
  benefits: [
    "Mentorship from senior developers",
    "Real project experience",
    "Certificate of completion",
    "Potential for full-time offer",
    "Flexible working hours",
  ],
  company_info: {
    name: "TechCorp Solutions",
    size: "50-200 employees",
    industry: "Software Development",
    founded: "2018",
    description:
      "A fast-growing tech company specializing in web and mobile applications for startups and enterprises.",
  },
  application_process: [
    "Submit application with resume",
    "Technical screening call (30 mins)",
    "Coding challenge (2 hours)",
    "Final interview with team (1 hour)",
    "Decision within 1 week",
  ],
}

export default function InternshipDetailsPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("overview")
  const [isSaved, setIsSaved] = useState(false)

  const skillMatch = internshipData.userSkills.filter(
    (skill) =>
      internshipData.requirements.skills.required.includes(skill) ||
      internshipData.requirements.skills.preferred.includes(skill),
  )

  const missingSkills = internshipData.requirements.skills.required.filter(
    (skill) => !internshipData.userSkills.includes(skill),
  )

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "requirements", label: "Requirements" },
    { id: "benefits", label: "Benefits" },
    { id: "apply", label: "How to Apply" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/recommendations">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Recommendations
                </Link>
              </Button>
            </div>

            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Saksham</h1>
                <p className="text-xs text-muted-foreground">AI Career Navigator</p>
              </div>
            </Link>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => setIsSaved(!isSaved)}>
                <Bookmark className={`w-4 h-4 mr-2 ${isSaved ? "fill-current" : ""}`} />
                {isSaved ? "Saved" : "Save"}
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">{internshipData.logo}</span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">{internshipData.title}</h1>
                  <p className="text-xl text-muted-foreground">{internshipData.company}</p>
                </div>
              </div>

              <Badge className="bg-accent/10 text-accent text-lg px-4 py-2">{internshipData.matchScore}% Match</Badge>
            </div>

            <div className="grid md:grid-cols-4 gap-6 mb-6">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-muted-foreground mr-2" />
                <span className="text-foreground">{internshipData.location}</span>
              </div>
              <div className="flex items-center">
                <DollarSign className="w-5 h-5 text-muted-foreground mr-2" />
                <span className="text-foreground">{internshipData.stipend}/month</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-muted-foreground mr-2" />
                <span className="text-foreground">{internshipData.duration}</span>
              </div>
              <div className="flex items-center">
                <Users className="w-5 h-5 text-muted-foreground mr-2" />
                <span className="text-foreground">{internshipData.company_info.size}</span>
              </div>
            </div>

            <Button size="lg" className="w-full md:w-auto">
              Apply Now
            </Button>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tab Navigation */}
            <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <Card>
              <CardContent className="p-8">
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-4">About This Internship</h3>
                      <p className="text-muted-foreground leading-relaxed">{internshipData.description}</p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-4">About {internshipData.company}</h3>
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Building className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-muted-foreground leading-relaxed mb-4">
                            {internshipData.company_info.description}
                          </p>
                          <div className="grid md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Industry:</span>
                              <span className="text-foreground ml-2">{internshipData.company_info.industry}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Founded:</span>
                              <span className="text-foreground ml-2">{internshipData.company_info.founded}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "requirements" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-4">Skills Required</h3>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Required Skills</h4>
                          <div className="flex flex-wrap gap-2">
                            {internshipData.requirements.skills.required.map((skill) => (
                              <Badge
                                key={skill}
                                variant={internshipData.userSkills.includes(skill) ? "default" : "destructive"}
                                className="flex items-center"
                              >
                                {internshipData.userSkills.includes(skill) ? (
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                ) : (
                                  <XCircle className="w-3 h-3 mr-1" />
                                )}
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium text-foreground mb-2">Preferred Skills</h4>
                          <div className="flex flex-wrap gap-2">
                            {internshipData.requirements.skills.preferred.map((skill) => (
                              <Badge
                                key={skill}
                                variant={internshipData.userSkills.includes(skill) ? "secondary" : "outline"}
                                className="flex items-center"
                              >
                                {internshipData.userSkills.includes(skill) && <CheckCircle className="w-3 h-3 mr-1" />}
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-4">Education & Experience</h3>
                      <div className="space-y-2">
                        <p className="text-muted-foreground">{internshipData.requirements.education}</p>
                        <p className="text-muted-foreground">{internshipData.requirements.experience}</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "benefits" && (
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">What You'll Get</h3>
                    <div className="space-y-3">
                      {internshipData.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-accent mr-3" />
                          <span className="text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "apply" && (
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">Application Process</h3>
                    <div className="space-y-4">
                      {internshipData.application_process.map((step, index) => (
                        <div key={index} className="flex items-start">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium mr-4 mt-1">
                            {index + 1}
                          </div>
                          <p className="text-muted-foreground pt-1">{step}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 p-6 bg-primary/5 rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2">Ready to Apply?</h4>
                      <p className="text-muted-foreground mb-4">
                        Make sure your profile is complete and your resume is up to date before applying.
                      </p>
                      <Button size="lg" className="w-full">
                        Submit Application
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Skill Gap Analysis */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Skill Match Analysis</h3>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Skills You Have</span>
                      <Badge variant="outline" className="bg-accent/10 text-accent">
                        {skillMatch.length}/
                        {internshipData.requirements.skills.required.length +
                          internshipData.requirements.skills.preferred.length}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {skillMatch.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {missingSkills.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Skills to Learn</span>
                        <Badge variant="outline" className="bg-secondary/10 text-secondary">
                          {missingSkills.length}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {missingSkills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <ExternalLink className="w-3 h-3 mr-2" />
                        Find Learning Resources
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Need Help */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Need Guidance?</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Connect with a mentor to get personalized advice about this internship and your application.
                </p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/mentor">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Ask a Mentor
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Similar Internships */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Similar Opportunities</h3>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer">
                      <h4 className="font-medium text-foreground text-sm">Backend Developer Intern</h4>
                      <p className="text-muted-foreground text-xs">DataTech Solutions</p>
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant="outline" className="text-xs">
                          87% Match
                        </Badge>
                        <span className="text-xs text-muted-foreground">₹22,000</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent" asChild>
                  <Link href="/recommendations">View All Similar</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
