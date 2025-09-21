"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Brain, Mic, Eye, EyeOff, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { signupUser } from "@/lib/api"; // Import signup API function

export default function SignupPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [signupMethod, setSignupMethod] = useState("email");
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    name: "",
    status: "",
    location: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const router = useRouter();

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    setError("");
    // Basic validation example before moving to next step
    if (currentStep === 1) {
      if (
        (signupMethod === "email" && !formData.email) ||
        (signupMethod === "phone" && !formData.phone)
      ) {
        setError("Please provide your email or phone.");
        return;
      }
    }
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setError("");
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    try {
      // Prepare data to send - include only relevant fields
      const dataToSend = {
        email: signupMethod === "email" ? formData.email : undefined,
        phone: signupMethod === "phone" ? formData.phone : undefined,
        name: formData.name,
        status: formData.status,
        location: formData.location,
        password: formData.password,
      };
      // Remove undefined keys
     (Object.keys(dataToSend) as (keyof typeof dataToSend)[]).forEach(
  (key) => dataToSend[key] === undefined && delete dataToSend[key]
);


      await signupUser(dataToSend);

      setIsLoading(false);

      // Redirect to onboarding or login page
      router.push("/onboarding");
    } catch (err: any) {
      setIsLoading(false);
      setError(err.message || "Signup failed.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Saksham</h1>
              <p className="text-sm text-muted-foreground">AI Career Navigator</p>
            </div>
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Join India's Career Revolution
          </h2>
          <p className="text-muted-foreground">
            Let's get you started on your career journey
          </p>

          <div className="flex justify-center mt-4">
            <select className="text-sm border border-border rounded-md px-3 py-1 bg-background">
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
            </select>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-muted-foreground mb-2">
            <span>
              Step {currentStep} of {totalSteps}
            </span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="border-0 shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">
              {currentStep === 1 && "Contact Method"}
              {currentStep === 2 && "Verification"}
              {currentStep === 3 && "About You"}
              {currentStep === 4 && "Secure Account"}
            </CardTitle>
            <CardDescription className="text-center">
              {currentStep === 1 && "Choose how you'd like to sign up"}
              {currentStep === 2 && "We've sent you a verification code"}
              {currentStep === 3 && "Tell us about yourself"}
              {currentStep === 4 && "Almost done! Set up your password"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Step 1: Contact Method */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <Tabs
                  value={signupMethod}
                  onValueChange={setSignupMethod}
                  className="w-full"
                >
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="email">Email Signup</TabsTrigger>
                    <TabsTrigger value="phone">Phone Signup</TabsTrigger>
                  </TabsList>

                  <TabsContent value="email" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email Address
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Mic className="w-4 h-4 mr-2" />
                      Speak your email
                    </Button>
                  </TabsContent>

                  <TabsContent value="phone" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        Phone Number
                      </label>
                      <div className="flex">
                        <div className="flex items-center px-3 border border-r-0 border-border rounded-l-md bg-muted">
                          <span className="text-sm">+91</span>
                        </div>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="9876543210"
                          className="rounded-l-none"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Mic className="w-4 h-4 mr-2" />
                      Speak your phone number
                    </Button>
                  </TabsContent>
                </Tabs>

                <div className="space-y-3">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">
                        Or continue with
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="w-full bg-transparent">
                      {/* SVG for Google icon */}
                      <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      Google
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      {/* SVG for LinkedIn icon */}
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      LinkedIn
                    </Button>
                  </div>

                  <Button onClick={handleNext} className="w-full">
                    Continue
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Verification */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-4">
                    Enter the 6-digit code sent to{" "}
                    {signupMethod === "email"
                      ? formData.email
                      : `+91 ${formData.phone}`}
                  </p>
                  <div className="flex justify-center space-x-2 mb-4">
                    {[...Array(6)].map((_, i) => (
                      <Input
                        key={i}
                        type="text"
                        maxLength={1}
                        className="w-12 h-12 text-center text-lg font-semibold"
                      />
                    ))}
                  </div>
                  <Button variant="outline" size="sm">
                    Resend Code (30s)
                  </Button>
                </div>

                <Button variant="outline" className="w-full bg-transparent">
                  <Mic className="w-4 h-4 mr-2" />
                  Speak the verification code
                </Button>

                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    className="flex-1 bg-transparent"
                  >
                    Back
                  </Button>
                  <Button onClick={handleNext} className="flex-1">
                    Verify & Continue
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Basic Info */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Full Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="status" className="text-sm font-medium">
                      Current Status
                    </label>
                    <select
                      id="status"
                      className="w-full px-3 py-2 border border-border rounded-md bg-background"
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({ ...formData, status: e.target.value })
                      }
                      required
                    >
                      <option value="">Select your status</option>
                      <option value="student">Student</option>
                      <option value="recent-graduate">Recent Graduate</option>
                      <option value="professional">Working Professional</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="location" className="text-sm font-medium">
                      Location
                    </label>
                    <select
                      id="location"
                      className="w-full px-3 py-2 border border-border rounded-md bg-background"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      required
                    >
                      <option value="">Select your state</option>
                      <option value="delhi">Delhi</option>
                      <option value="mumbai">Mumbai</option>
                      <option value="bangalore">Bangalore</option>
                      <option value="hyderabad">Hyderabad</option>
                      <option value="pune">Pune</option>
                      <option value="chennai">Chennai</option>
                      <option value="kolkata">Kolkata</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <Button variant="outline" className="w-full bg-transparent">
                  <Mic className="w-4 h-4 mr-2" />
                  Tell us your details
                </Button>

                <div className="text-center">
                  <p className="text-sm text-primary font-medium">Almost Done! 🎉</p>
                </div>

                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    className="flex-1 bg-transparent"
                  >
                    Back
                  </Button>
                  <Button onClick={handleNext} className="flex-1">
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4: Password & Consent */}
            {currentStep === 4 && (
              <form onSubmit={handleSignup} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="password" className="text-sm font-medium">
                      Password
                    </label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Password strength: <span className="text-green-600">Strong</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="confirmPassword" className="text-sm font-medium">
                      Confirm Password
                    </label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        setFormData({ ...formData, confirmPassword: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox id="terms" required />
                    <label
                      htmlFor="terms"
                      className="text-sm text-muted-foreground leading-relaxed"
                    >
                      I agree to the{" "}
                      <Link href="/terms" className="text-primary hover:underline">
                        Terms & Conditions
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </Link>
                    </label>
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox id="newsletter" />
                    <label htmlFor="newsletter" className="text-sm text-muted-foreground">
                      Get internship updates and career tips (optional)
                    </label>
                  </div>
                </div>

                {error && (
                  <p className="text-red-500 text-sm mt-2" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex space-x-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleBack}
                    className="flex-1 bg-transparent"
                  >
                    Back
                  </Button>
                  <Button type="submit" className="flex-1" disabled={isLoading}>
                    {isLoading ? "Creating Account..." : "Create My Account"}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Trust Elements */}
        <div className="mt-6 space-y-4">
          <div className="text-center">
            <Badge variant="secondary" className="text-xs mb-2">
              Join 10,000+ Students
            </Badge>
            <p className="text-xs text-muted-foreground">
              100% Free Platform • Government Partnership • Your Privacy Matters
            </p>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-primary hover:underline font-medium">
                Sign In
              </Link>
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Or{" "}
              <Link href="/onboarding" className="text-primary hover:underline">
                skip sign up and continue as guest
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
