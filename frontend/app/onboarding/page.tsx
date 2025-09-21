"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Brain,
  Mic,
  ChevronLeft,
  ChevronRight,
  Code,
  Briefcase,
  Palette,
  Calculator,
  Heart,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"
import SignInPrompt from "@/components/sign-in-prompt"

const steps = [
  { id: 1, title: "Welcome", description: "Let's get started" },
  { id: 2, title: "Profile", description: "Tell us about yourself" },
  { id: 3, title: "Skills & Interests", description: "What are you passionate about?" },
  { id: 4, title: "Preferences", description: "Your internship goals" },
]

const skillCategories = [
  { name: "Programming", icon: Code, skills: ["JavaScript", "Python", "Java", "React", "Node.js"] },
  { name: "Design", icon: Palette, skills: ["UI/UX", "Graphic Design", "Figma", "Adobe Creative"] },
  { name: "Business", icon: Briefcase, skills: ["Marketing", "Sales", "Strategy", "Analytics"] },
  { name: "Data", icon: Calculator, skills: ["Data Analysis", "Excel", "SQL", "Statistics"] },
]

const interestCategories = [
  { name: "Technology", icon: Code, color: "bg-primary/10 text-primary" },
  { name: "Business", icon: Briefcase, color: "bg-secondary/10 text-secondary" },
  { name: "Creative", icon: Palette, color: "bg-accent/10 text-accent" },
  { name: "Social Impact", icon: Heart, color: "bg-pink-100 text-pink-600" },
]

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
]

export default function OnboardingPage() {
  const [showSignInPrompt, setShowSignInPrompt] = useState(true)
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    degree: "",
    fieldOfStudy: "",
    yearOfStudy: "",
    institution: "",
    skills: [] as string[],
    interests: [] as string[],
    duration: "",
    preferredLocations: [] as string[],
    stipendRange: [0, 50000],
    workMode: "",
  })

  const progress = (currentStep / steps.length) * 100

  const handleContinueAsGuest = () => {
    setShowSignInPrompt(false)
  }

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const toggleSkill = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter((s) => s !== skill) : [...prev.skills, skill],
    }))
  }

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="text-center space-y-6">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Brain className="w-12 h-12 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Welcome to Saksham AI!</h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                We'll help you find the perfect internship by understanding your unique profile, skills, and career
                aspirations. This will only take a few minutes.
              </p>
            </div>
            <div className="bg-muted/50 p-4 rounded-lg max-w-md mx-auto">
              <p className="text-sm text-muted-foreground">
                <strong>Privacy First:</strong> Your information is secure and will only be used to match you with
                relevant internship opportunities.
              </p>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Tell Us About Yourself</h2>
              <p className="text-muted-foreground">Help us understand your background and educational journey</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location *</Label>
                  <select
                    id="location"
                    className="w-full p-2 border border-border rounded-md bg-background"
                    value={formData.location}
                    onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                  >
                    <option value="">Select your state</option>
                    {indianStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="degree">Degree/Course *</Label>
                  <Input
                    id="degree"
                    value={formData.degree}
                    onChange={(e) => setFormData((prev) => ({ ...prev, degree: e.target.value }))}
                    placeholder="B.Tech, MBA, B.Com, etc."
                  />
                </div>
                <div>
                  <Label htmlFor="fieldOfStudy">Field of Study *</Label>
                  <Input
                    id="fieldOfStudy"
                    value={formData.fieldOfStudy}
                    onChange={(e) => setFormData((prev) => ({ ...prev, fieldOfStudy: e.target.value }))}
                    placeholder="Computer Science, Marketing, etc."
                  />
                </div>
                <div>
                  <Label htmlFor="yearOfStudy">Year of Study</Label>
                  <select
                    id="yearOfStudy"
                    className="w-full p-2 border border-border rounded-md bg-background"
                    value={formData.yearOfStudy}
                    onChange={(e) => setFormData((prev) => ({ ...prev, yearOfStudy: e.target.value }))}
                  >
                    <option value="">Select year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Final Year">Final Year</option>
                    <option value="Graduate">Graduate</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="institution">Institution</Label>
                  <Input
                    id="institution"
                    value={formData.institution}
                    onChange={(e) => setFormData((prev) => ({ ...prev, institution: e.target.value }))}
                    placeholder="Your college/university name"
                  />
                </div>
              </div>
            </div>

            <div className="bg-primary/5 p-4 rounded-lg">
              <Button variant="outline" className="w-full bg-transparent" size="lg">
                <Mic className="w-5 h-5 mr-2" />
                Speak Your Details (Voice Input)
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-2">
                Click to use voice input in Hindi or English
              </p>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">Skills & Interests</h2>
              <p className="text-muted-foreground">
                Select your skills and areas of interest to get better recommendations
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Your Skills</h3>
              <div className="space-y-6">
                {skillCategories.map((category) => (
                  <div key={category.name}>
                    <div className="flex items-center mb-3">
                      <category.icon className="w-5 h-5 text-primary mr-2" />
                      <h4 className="font-medium text-foreground">{category.name}</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant={formData.skills.includes(skill) ? "default" : "outline"}
                          className="cursor-pointer hover:bg-primary/10"
                          onClick={() => toggleSkill(skill)}
                        >
                          {formData.skills.includes(skill) && <CheckCircle className="w-3 h-3 mr-1" />}
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Areas of Interest</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {interestCategories.map((interest) => (
                  <Card
                    key={interest.name}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      formData.interests.includes(interest.name)
                        ? "ring-2 ring-primary bg-primary/5"
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => toggleInterest(interest.name)}
                  >
                    <CardContent className="p-4 text-center">
                      <div
                        className={`w-12 h-12 rounded-full ${interest.color} flex items-center justify-center mx-auto mb-2`}
                      >
                        <interest.icon className="w-6 h-6" />
                      </div>
                      <p className="text-sm font-medium">{interest.name}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="additionalSkills">Additional Skills or Experience</Label>
              <Textarea
                id="additionalSkills"
                placeholder="Tell us about any other skills, projects, or experiences you'd like to highlight..."
                className="mt-2"
              />
            </div>

            <div className="bg-secondary/5 p-4 rounded-lg">
              <Button variant="outline" className="w-full bg-transparent" size="lg">
                <Mic className="w-5 h-5 mr-2" />
                Tell Us Your Skills (Voice Input)
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-2">
                Describe your skills and interests using voice
              </p>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">Internship Preferences</h2>
              <p className="text-muted-foreground">Help us find internships that match your goals and preferences</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="duration">Preferred Duration</Label>
                <select
                  id="duration"
                  className="w-full p-2 border border-border rounded-md bg-background mt-2"
                  value={formData.duration}
                  onChange={(e) => setFormData((prev) => ({ ...prev, duration: e.target.value }))}
                >
                  <option value="">Select duration</option>
                  <option value="1-2 months">1-2 months</option>
                  <option value="3-4 months">3-4 months</option>
                  <option value="5-6 months">5-6 months</option>
                  <option value="6+ months">6+ months</option>
                </select>
              </div>

              <div>
                <Label htmlFor="workMode">Work Mode Preference</Label>
                <select
                  id="workMode"
                  className="w-full p-2 border border-border rounded-md bg-background mt-2"
                  value={formData.workMode}
                  onChange={(e) => setFormData((prev) => ({ ...prev, workMode: e.target.value }))}
                >
                  <option value="">Select work mode</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                  <option value="No preference">No preference</option>
                </select>
              </div>
            </div>

            <div>
              <Label>Preferred Locations (Select multiple)</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2 max-h-40 overflow-y-auto">
                {indianStates.slice(0, 15).map((state) => (
                  <Badge
                    key={state}
                    variant={formData.preferredLocations.includes(state) ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary/10 justify-center"
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        preferredLocations: prev.preferredLocations.includes(state)
                          ? prev.preferredLocations.filter((l) => l !== state)
                          : [...prev.preferredLocations, state],
                      }))
                    }}
                  >
                    {state}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <Label>Expected Stipend Range (per month)</Label>
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>₹0</span>
                  <span>₹50,000+</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50000"
                  step="5000"
                  className="w-full"
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      stipendRange: [0, Number.parseInt(e.target.value)],
                    }))
                  }
                />
                <div className="text-center">
                  <Badge variant="secondary">₹0 - ₹{formData.stipendRange[1].toLocaleString()}</Badge>
                </div>
              </div>
            </div>

            <div className="bg-accent/5 p-6 rounded-lg text-center">
              <h3 className="font-semibold text-foreground mb-2">Almost Done!</h3>
              <p className="text-muted-foreground text-sm mb-4">
                You're all set to discover amazing internship opportunities tailored just for you.
              </p>
              <Button size="lg" className="w-full md:w-auto">
                Complete My Profile
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sign-in Prompt */}
      {showSignInPrompt && (
        <SignInPrompt onClose={() => setShowSignInPrompt(false)} onContinueAsGuest={handleContinueAsGuest} />
      )}

      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur">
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
              <select className="text-sm border border-border rounded-md px-2 py-1 bg-background">
                <option value="en">EN</option>
                <option value="hi">हिं</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Header */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-foreground">Getting Started</h1>
            <Badge variant="outline">
              Step {currentStep} of {steps.length}
            </Badge>
          </div>

          <Progress value={progress} className="mb-4" />

          <div className="flex justify-between text-sm">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`text-center ${step.id <= currentStep ? "text-primary" : "text-muted-foreground"}`}
              >
                <div className="font-medium">{step.title}</div>
                <div className="text-xs">{step.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <Card className="max-w-4xl mx-auto">
          <CardContent className="p-8">{renderStep()}</CardContent>
        </Card>

        {/* Navigation */}
        <div className="max-w-4xl mx-auto mt-8 flex justify-between">
          <Button variant="outline" onClick={handlePrev} disabled={currentStep === 1}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          {currentStep < steps.length ? (
            <Button onClick={handleNext}>
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button asChild>
              <Link href="/dashboard">
                Go to Dashboard
                <ChevronRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
