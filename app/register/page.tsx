"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Eye, EyeOff, User, Mail, Phone, Calendar } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    username: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
    agreePromotions: false,
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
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

      {/* Register Card */}
      <Card className="relative w-full max-w-2xl bg-black/80 border-2 border-cyan-400/50 backdrop-blur-sm">
        <div className="p-8">
          {/* Back Button */}
          <Link href="/" className="inline-flex items-center text-white hover:text-cyan-400 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Link>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-white text-2xl font-bold mb-2">Create Account</h2>
            <p className="text-gray-300 text-sm">Join ReddyClub365 and start your betting journey</p>
          </div>

          {/* Form */}
          <form className="space-y-6">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName" className="text-white text-sm font-medium">
                  First Name <span className="text-red-500">*</span>
                </Label>
                <div className="relative mt-2">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <Input
                    id="firstName"
                    type="text"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    className="pl-10 bg-white border-gray-300 text-black placeholder-gray-500"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="lastName" className="text-white text-sm font-medium">
                  Last Name <span className="text-red-500">*</span>
                </Label>
                <div className="relative mt-2">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <Input
                    id="lastName"
                    type="text"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className="pl-10 bg-white border-gray-300 text-black placeholder-gray-500"
                  />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email" className="text-white text-sm font-medium">
                  Email Address <span className="text-red-500">*</span>
                </Label>
                <div className="relative mt-2">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="pl-10 bg-white border-gray-300 text-black placeholder-gray-500"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="phone" className="text-white text-sm font-medium">
                  Phone Number <span className="text-red-500">*</span>
                </Label>
                <div className="relative mt-2">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 9876543210"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="pl-10 bg-white border-gray-300 text-black placeholder-gray-500"
                  />
                </div>
              </div>
            </div>

            {/* Date of Birth */}
            <div>
              <Label htmlFor="dateOfBirth" className="text-white text-sm font-medium">
                Date of Birth <span className="text-red-500">*</span>
              </Label>
              <div className="relative mt-2">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  className="pl-10 bg-white border-gray-300 text-black"
                />
              </div>
              <p className="text-gray-400 text-xs mt-1">You must be 18+ to register</p>
            </div>

            {/* Account Information */}
            <div>
              <Label htmlFor="username" className="text-white text-sm font-medium">
                Username <span className="text-red-500">*</span>
              </Label>
              <div className="relative mt-2">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={(e) => handleInputChange("username", e.target.value)}
                  className="pl-10 bg-white border-gray-300 text-black placeholder-gray-500"
                />
              </div>
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="password" className="text-white text-sm font-medium">
                  Password <span className="text-red-500">*</span>
                </Label>
                <div className="relative mt-2">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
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

              <div>
                <Label htmlFor="confirmPassword" className="text-white text-sm font-medium">
                  Confirm Password <span className="text-red-500">*</span>
                </Label>
                <div className="relative mt-2">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    className="bg-white border-gray-300 text-black placeholder-gray-500 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="agreeTerms"
                  checked={formData.agreeTerms}
                  onCheckedChange={(checked) => handleInputChange("agreeTerms", checked as boolean)}
                  className="mt-1"
                />
                <Label htmlFor="agreeTerms" className="text-white text-sm leading-relaxed">
                  I agree to the{" "}
                  <Link href="/terms" className="text-cyan-400 hover:underline">
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-cyan-400 hover:underline">
                    Privacy Policy
                  </Link>{" "}
                  <span className="text-red-500">*</span>
                </Label>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="agreePromotions"
                  checked={formData.agreePromotions}
                  onCheckedChange={(checked) => handleInputChange("agreePromotions", checked as boolean)}
                  className="mt-1"
                />
                <Label htmlFor="agreePromotions" className="text-white text-sm leading-relaxed">
                  I would like to receive promotional offers and bonuses via email and SMS
                </Label>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold py-3 rounded-full"
            >
              CREATE ACCOUNT
            </Button>

            <div className="text-center">
              <p className="text-gray-400 text-sm">
                Already have an account?{" "}
                <Link href="/login" className="text-cyan-400 hover:underline font-medium">
                  Sign In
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
