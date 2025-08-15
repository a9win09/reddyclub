"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Mail, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 to-black"></div>

      {/* Logo */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
        <h1 className="text-amber-400 text-2xl font-bold">
          REDDYCLUB<span className="text-white">365</span>
        </h1>
      </div>

      {/* Forgot Password Card */}
      <Card className="relative w-full max-w-md bg-black/80 border-2 border-cyan-400/50 backdrop-blur-sm">
        <div className="p-8">
          {/* Back Button */}
          <Link href="/login" className="inline-flex items-center text-white hover:text-cyan-400 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Login
          </Link>

          {!isSubmitted ? (
            <>
              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-white text-2xl font-bold mb-2">Forgot Password?</h2>
                <p className="text-gray-300 text-sm">
                  Enter your email address and we'll send you a link to reset your password.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="email" className="text-white text-sm font-medium">
                    Email Address <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-white border-gray-300 text-black placeholder-gray-500"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold py-3 rounded-full"
                >
                  SEND RESET LINK
                </Button>
              </form>
            </>
          ) : (
            <>
              {/* Success Message */}
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h2 className="text-white text-2xl font-bold mb-2">Check Your Email</h2>
                <p className="text-gray-300 text-sm mb-6">
                  We've sent a password reset link to <strong className="text-white">{email}</strong>
                </p>
                <p className="text-gray-400 text-xs mb-6">
                  Didn't receive the email? Check your spam folder or try again.
                </p>
                <div className="space-y-3">
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                    className="w-full border-amber-600/50 text-amber-400 hover:bg-amber-600/20 bg-transparent"
                  >
                    Try Different Email
                  </Button>
                  <Link href="/login">
                    <Button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold">
                      Back to Login
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}

          {!isSubmitted && (
            <div className="text-center mt-6">
              <p className="text-gray-400 text-sm">
                Remember your password?{" "}
                <Link href="/login" className="text-cyan-400 hover:underline font-medium">
                  Sign In
                </Link>
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Disclaimer */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 max-w-2xl px-4">
        <p className="text-gray-400 text-xs text-center leading-relaxed">
          <strong>Disclaimer:</strong> Please note that Gambling involves a financial risk and could be addictive over
          time if not practised within limits. Only 18+ people should use the services and should use it responsibly.
          Players should be aware of any laws governing themselves accordingly.
        </p>
      </div>
    </div>
  )
}
