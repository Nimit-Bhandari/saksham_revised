"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Brain,
  Bell,
  Search,
  Filter,
  Star,
  MessageCircle,
  Video,
  Phone,
  Paperclip,
  Mic,
  Send,
  MoreVertical,
  Calendar,
  Clock,
  Target,
  Briefcase,
  User,
} from "lucide-react"
import Link from "next/link"
import { UserAvatar } from "@/components/user-avatar"

const mentors = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    title: "Senior Software Engineer",
    company: "Google India",
    expertise: ["Full Stack Development", "System Design", "Career Guidance"],
    rating: 4.9,
    reviews: 127,
    isOnline: true,
    avatar: "/indian-male-software-engineer.png",
    lastMessage: "Happy to help with your resume review!",
    lastMessageTime: "2 min ago",
    unreadCount: 2,
  },
  {
    id: 2,
    name: "Priya Sharma",
    title: "Product Manager",
    company: "Microsoft",
    expertise: ["Product Management", "Strategy", "Leadership"],
    rating: 4.8,
    reviews: 89,
    isOnline: false,
    avatar: "/indian-female-product-manager.jpg",
    lastMessage: "Let's schedule a mock interview session",
    lastMessageTime: "1 hour ago",
    unreadCount: 0,
  },
  {
    id: 3,
    name: "Amit Patel",
    title: "Data Scientist",
    company: "Flipkart",
    expertise: ["Machine Learning", "Data Analysis", "Python"],
    rating: 4.7,
    reviews: 156,
    isOnline: true,
    avatar: "/indian-male-data-scientist.jpg",
    lastMessage: "Great progress on your ML project!",
    lastMessageTime: "30 min ago",
    unreadCount: 1,
  },
]

const messages = [
  {
    id: 1,
    sender: "mentor",
    content:
      "Hi Priyam! I've reviewed your resume and I have some suggestions that could really strengthen your profile.",
    timestamp: "10:30 AM",
    type: "text",
  },
  {
    id: 2,
    sender: "user",
    content: "Thank you so much! I'd love to hear your feedback. What areas should I focus on?",
    timestamp: "10:32 AM",
    type: "text",
  },
  {
    id: 3,
    sender: "mentor",
    content:
      "Your technical skills section is strong, but I'd recommend adding more specific project details and quantifiable achievements. Also, consider adding a brief summary at the top.",
    timestamp: "10:35 AM",
    type: "text",
  },
  {
    id: 4,
    sender: "user",
    content: "That makes sense. Should I include my internship project metrics?",
    timestamp: "10:37 AM",
    type: "text",
  },
]

export default function MentorPage() {
  const [selectedMentor, setSelectedMentor] = useState(mentors[0])
  const [newMessage, setNewMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [isListening, setIsListening] = useState(false)

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Add message logic here
      setNewMessage("")
    }
  }

  const startVoiceInput = () => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      const recognition = new SpeechRecognition()

      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = "en-US"

      recognition.onstart = () => {
        setIsListening(true)
      }

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setNewMessage(transcript)
        setIsListening(false)
      }

      recognition.onerror = () => {
        setIsListening(false)
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognition.start()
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
              <UserAvatar />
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
                  <Button variant="default" className="w-full justify-start">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Mentor Chat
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

          {/* Main Chat Interface */}
          <div className="lg:col-span-3">
            <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-12rem)]">
              {/* Mentor List Sidebar */}
              <div className="lg:col-span-1">
                <Card className="h-full">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Mentors</CardTitle>
                    <div className="flex space-x-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          placeholder="Search mentors..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="space-y-1">
                      {mentors.map((mentor) => (
                        <div
                          key={mentor.id}
                          className={`p-3 cursor-pointer hover:bg-accent/50 transition-colors ${
                            selectedMentor.id === mentor.id ? "bg-accent" : ""
                          }`}
                          onClick={() => setSelectedMentor(mentor)}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="relative">
                              <Avatar className="w-10 h-10">
                                <AvatarImage src={mentor.avatar || "/placeholder.svg"} alt={mentor.name} />
                                <AvatarFallback>
                                  {mentor.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              {mentor.isOnline && (
                                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-foreground truncate">{mentor.name}</p>
                                {mentor.unreadCount > 0 && (
                                  <Badge className="h-5 w-5 rounded-full p-0 text-xs">{mentor.unreadCount}</Badge>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground truncate">{mentor.lastMessage}</p>
                              <p className="text-xs text-muted-foreground">{mentor.lastMessageTime}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Chat Area */}
              <div className="lg:col-span-2">
                <Card className="h-full flex flex-col">
                  {/* Chat Header */}
                  <CardHeader className="pb-3 border-b">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={selectedMentor.avatar || "/placeholder.svg"} alt={selectedMentor.name} />
                          <AvatarFallback>
                            {selectedMentor.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-foreground">{selectedMentor.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {selectedMentor.title} at {selectedMentor.company}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Phone className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Video className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  {/* Messages */}
                  <CardContent className="flex-1 p-4 overflow-y-auto">
                    <div className="space-y-4">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[70%] p-3 rounded-lg group relative ${
                              message.sender === "user"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-foreground"
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p
                              className={`text-xs mt-1 ${
                                message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                              }`}
                            >
                              {message.timestamp}
                            </p>
                            <div className="absolute -bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="flex space-x-1 bg-background border rounded-full px-2 py-1">
                                <button className="text-xs hover:bg-accent rounded">👍</button>
                                <button className="text-xs hover:bg-accent rounded">❤️</button>
                                <button className="text-xs hover:bg-accent rounded">😊</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>

                  {/* Message Input */}
                  <div className="p-4 border-t">
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Paperclip className="w-4 h-4" />
                      </Button>
                      <div className="flex-1 relative">
                        <Textarea
                          placeholder="Type your message..."
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          className="min-h-[40px] max-h-[120px] resize-none pr-20"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              e.preventDefault()
                              handleSendMessage()
                            }
                          }}
                        />
                        <div className="absolute right-2 bottom-2 flex items-center space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={startVoiceInput}
                            disabled={isListening}
                            className={isListening ? "animate-pulse bg-red-100" : ""}
                          >
                            <Mic className="w-4 h-4" />
                          </Button>
                          <Button onClick={handleSendMessage} size="sm">
                            <Send className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Button variant="outline" size="sm" onClick={() => setNewMessage("Can you review my resume?")}>
                        Review Resume
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setNewMessage("I'd like to schedule a mock interview")}
                      >
                        Mock Interview
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setNewMessage("Can you provide career guidance?")}
                      >
                        Career Advice
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Mentor Profile Panel */}
              <div className="lg:col-span-1">
                <Card className="h-full">
                  <CardContent className="p-4">
                    <div className="text-center mb-4">
                      <Avatar className="w-16 h-16 mx-auto mb-3">
                        <AvatarImage src={selectedMentor.avatar || "/placeholder.svg"} alt={selectedMentor.name} />
                        <AvatarFallback>
                          {selectedMentor.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <h3 className="font-semibold text-foreground">{selectedMentor.name}</h3>
                      <p className="text-sm text-muted-foreground">{selectedMentor.title}</p>
                      <p className="text-sm text-muted-foreground">{selectedMentor.company}</p>

                      <div className="flex items-center justify-center space-x-1 mt-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{selectedMentor.rating}</span>
                        <span className="text-sm text-muted-foreground">({selectedMentor.reviews} reviews)</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Expertise</h4>
                        <div className="flex flex-wrap gap-1">
                          {selectedMentor.expertise.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Button className="w-full" size="sm">
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule Session
                        </Button>
                        <Button variant="outline" className="w-full bg-transparent" size="sm">
                          <Clock className="w-4 h-4 mr-2" />
                          Quick Question
                        </Button>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-2">Session Templates</h4>
                        <div className="space-y-1">
                          <Button variant="ghost" className="w-full justify-start text-sm h-8">
                            Resume Review
                          </Button>
                          <Button variant="ghost" className="w-full justify-start text-sm h-8">
                            Mock Interview
                          </Button>
                          <Button variant="ghost" className="w-full justify-start text-sm h-8">
                            Career Guidance
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
