"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Eye, EyeOff } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)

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

      {/* Login Card */}
      <Card className="relative w-full max-w-md bg-black/80 border-2 border-cyan-400/50 backdrop-blur-sm">
        <div className="p-8">
          {/* Back Button */}
          <Link href="/" className="inline-flex items-center text-white hover:text-cyan-400 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Link>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-white text-2xl font-bold mb-2">Sign in</h2>
            <p className="text-gray-300 text-sm">Please enter your login details here.</p>
          </div>

          {/* Form */}
          <form className="space-y-6">
            <div>
              <Label htmlFor="username" className="text-white text-sm font-medium">
                Username <span className="text-red-500">*</span>
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-2 bg-white border-gray-300 text-black placeholder-gray-500"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-white text-sm font-medium">
                Password
              </Label>
              <div className="relative mt-2">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white border-gray-300 text-black placeholder-gray-500 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="rememberMe"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                />
                <Label htmlFor="rememberMe" className="text-white text-sm">
                  Remember me
                </Label>
              </div>
              <Link href="/forgot-password" className="text-cyan-400 hover:underline text-sm">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold py-3 rounded-full"
            >
              LOGIN
            </Button>

            <div className="text-center">
              <p className="text-gray-400 text-sm">
                Don't have an account?{" "}
                <Link href="/register" className="text-cyan-400 hover:underline font-medium">
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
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
