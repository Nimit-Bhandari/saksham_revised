"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Clock, X, Mic } from "lucide-react"

interface SkillAssessmentModalProps {
  isOpen: boolean
  onClose: () => void
  assessment: {
    id: number
    title: string
    duration: string
    questions: number
    difficulty: string
  }
}

export function SkillAssessmentModal({ isOpen, onClose, assessment }: SkillAssessmentModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [selectedAnswer, setSelectedAnswer] = useState("")
  const [isVoiceActive, setIsVoiceActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(900) // 15 minutes in seconds

  const mockQuestions = [
    {
      id: 1,
      question: "What is the correct way to create a React component?",
      options: [
        "function Component() { return <div>Hello</div> }",
        "const Component = () => <div>Hello</div>",
        "class Component extends React.Component { render() { return <div>Hello</div> } }",
        "All of the above",
      ],
      correct: 3,
    },
    // Add more mock questions...
  ]

  const handleNext = () => {
    if (currentQuestion < assessment.questions) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer("")
    } else {
      // Complete assessment
      onClose()
      alert(`Assessment completed! Your score: ${Math.floor(Math.random() * 20) + 80}%`)
    }
  }

  const toggleVoice = () => {
    setIsVoiceActive(!isVoiceActive)
    if (!isVoiceActive) {
      setTimeout(() => {
        setIsVoiceActive(false)
        setSelectedAnswer("All of the above")
      }, 2000)
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            {assessment.title}
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {formatTime(timeLeft)}
              </Badge>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>
                Question {currentQuestion} of {assessment.questions}
              </span>
              <span>{Math.round((currentQuestion / assessment.questions) * 100)}% Complete</span>
            </div>
            <Progress value={(currentQuestion / assessment.questions) * 100} />
          </div>

          {/* Question */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {mockQuestions[0]?.question || `Sample question ${currentQuestion} for ${assessment.title}`}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                {(
                  mockQuestions[0]?.options || [
                    "Option A - Sample answer",
                    "Option B - Another sample answer",
                    "Option C - Third sample answer",
                    "Option D - Fourth sample answer",
                  ]
                ).map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Voice Input */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={toggleVoice}
              className={isVoiceActive ? "animate-pulse border-primary" : ""}
            >
              <Mic className="w-4 h-4 mr-2" />
              {isVoiceActive ? "Listening..." : "Voice Answer"}
            </Button>

            <div className="flex space-x-2">
              <Button variant="outline" onClick={onClose}>
                Exit Assessment
              </Button>
              <Button onClick={handleNext} disabled={!selectedAnswer}>
                {currentQuestion === assessment.questions ? "Complete" : "Next Question"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
