"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Brain,
  Bell,
  User,
  MapPin,
  Clock,
  DollarSign,
  Target,
  Briefcase,
  MessageCircle,
  Star,
  ChevronRight,
  Calendar,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
} from "lucide-react"
import Link from "next/link"

const applications = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "TechCorp Solutions",
    location: "Bangalore, Karnataka",
    stipend: "₹25,000",
    duration: "3 months",
    appliedDate: "2024-01-15",
    status: "Under Review",
    statusColor: "bg-secondary/10 text-secondary",
    logo: "TC",
  },
  {
    id: 2,
    title: "Digital Marketing Intern",
    company: "GrowthLabs",
    location: "Mumbai, Maharashtra",
    stipend: "₹20,000",
    duration: "4 months",
    appliedDate: "2024-01-12",
    status: "Interview Scheduled",
    statusColor: "bg-primary/10 text-primary",
    logo: "GL",
  },
  {
    id: 3,
    title: "Data Analyst Intern",
    company: "DataViz Inc",
    location: "Hyderabad, Telangana",
    stipend: "₹30,000",
    duration: "6 months",
    appliedDate: "2024-01-10",
    status: "Accepted",
    statusColor: "bg-accent/10 text-accent",
    logo: "DV",
  },
  {
    id: 4,
    title: "UI/UX Design Intern",
    company: "DesignStudio",
    location: "Pune, Maharashtra",
    stipend: "₹22,000",
    duration: "3 months",
    appliedDate: "2024-01-08",
    status: "Rejected",
    statusColor: "bg-destructive/10 text-destructive",
    logo: "DS",
  },
]

export default function ApplicationsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Accepted":
        return <CheckCircle className="w-4 h-4" />
      case "Rejected":
        return <XCircle className="w-4 h-4" />
      case "Interview Scheduled":
        return <Calendar className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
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

              <div className="relative group">
                <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">PS</AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline text-sm">Priya</span>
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
                  <Button variant="default" className="w-full justify-start">
                    <Briefcase className="w-4 h-4 mr-2" />
                    Applications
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
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">My Applications</h1>
              <p className="text-muted-foreground">Track your internship applications and their status</p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Applied</p>
                      <p className="text-2xl font-bold text-foreground">4</p>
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
                      <p className="text-sm text-muted-foreground">Under Review</p>
                      <p className="text-2xl font-bold text-foreground">1</p>
                    </div>
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-secondary" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Interviews</p>
                      <p className="text-2xl font-bold text-foreground">1</p>
                    </div>
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Success Rate</p>
                      <p className="text-2xl font-bold text-foreground">25%</p>
                    </div>
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Applications List */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Recent Applications</h2>
                <Button asChild>
                  <Link href="/recommendations">
                    Find More Internships
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                {applications.map((application) => (
                  <Card key={application.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <span className="text-primary font-semibold text-sm">{application.logo}</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{application.title}</h3>
                            <p className="text-muted-foreground text-sm">{application.company}</p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                              <div className="flex items-center">
                                <MapPin className="w-3 h-3 mr-1" />
                                {application.location}
                              </div>
                              <div className="flex items-center">
                                <DollarSign className="w-3 h-3 mr-1" />
                                {application.stipend}
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {application.duration}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <Badge className={`${application.statusColor} mb-2`}>
                            <div className="flex items-center">
                              {getStatusIcon(application.status)}
                              <span className="ml-1">{application.status}</span>
                            </div>
                          </Badge>
                          <p className="text-sm text-muted-foreground">
                            Applied: {new Date(application.appliedDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-end mt-4 space-x-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/internship/${application.id}`}>
                            <Eye className="w-3 h-3 mr-2" />
                            View Details
                          </Link>
                        </Button>
                        {application.status === "Interview Scheduled" && (
                          <Button size="sm">
                            <Calendar className="w-3 h-3 mr-2" />
                            Schedule Interview
                          </Button>
                        )}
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
  )
}
