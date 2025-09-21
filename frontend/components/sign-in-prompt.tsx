"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, X } from "lucide-react"
import Link from "next/link"

interface SignInPromptProps {
  onClose: () => void
  onContinueAsGuest: () => void
}

export default function SignInPrompt({ onClose, onContinueAsGuest }: SignInPromptProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md border-0 shadow-xl">
        <CardHeader className="text-center relative">
          <Button variant="ghost" size="sm" className="absolute right-2 top-2" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>

          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Saksham</h1>
              <p className="text-xs text-muted-foreground">AI Career Navigator</p>
            </div>
          </div>

          <CardTitle className="text-xl">Sign In to Save Your Progress</CardTitle>
          <CardDescription>
            Create an account to save your preferences, track applications, and get personalized recommendations
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Button asChild className="w-full">
              <Link href="/auth/signup">Sign Up</Link>
            </Button>
            <Button variant="outline" asChild className="w-full bg-transparent">
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>

          <div className="text-center">
            <button
              onClick={onContinueAsGuest}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors underline"
            >
              Continue as guest (data won't be saved)
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
