"use client"

import { useState } from "react"
import { Bell, Palette, User, CreditCard, HelpCircle, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import BottomNavigation from "@/components/bottom-navigation"
import Header from "@/components/header"

export default function PreferencesPage() {
  const [notifications, setNotifications] = useState(true)
  const [soundEffects, setSoundEffects] = useState(true)
  const [darkMode, setDarkMode] = useState(true)
  const [language, setLanguage] = useState("en")
  const [currency, setCurrency] = useState("INR")

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900">
      <Header />

      <div className="max-w-4xl mx-auto p-4 md:p-6 pb-24 md:pb-6 pt-20">
        {/* Profile Section */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-amber-100">Vkmalani9950</CardTitle>
                <CardDescription className="text-amber-200/70">Premium Member</CardDescription>
                <Badge variant="secondary" className="bg-amber-600/20 text-amber-300 mt-1">
                  VIP Level 3
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-amber-900/30 rounded-lg p-3">
                <div className="text-2xl font-bold text-amber-100">₹0.00</div>
                <div className="text-sm text-amber-200/70">Balance</div>
              </div>
              <div className="bg-amber-900/30 rounded-lg p-3">
                <div className="text-2xl font-bold text-amber-100">₹0.00</div>
                <div className="text-sm text-amber-200/70">Bonus</div>
              </div>
              <div className="bg-amber-900/30 rounded-lg p-3">
                <div className="text-2xl font-bold text-amber-100">156</div>
                <div className="text-sm text-amber-200/70">Bets Placed</div>
              </div>
              <div className="bg-amber-900/30 rounded-lg p-3">
                <div className="text-2xl font-bold text-amber-100">89%</div>
                <div className="text-sm text-amber-200/70">Win Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Settings */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-amber-100 flex items-center gap-2">
              <User className="h-5 w-5" />
              Account Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Personal Information</div>
                <div className="text-sm text-amber-200/70">Update your profile details</div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-600 text-amber-100 hover:bg-amber-800/50 bg-transparent"
              >
                Edit
              </Button>
            </div>
            <Separator className="bg-amber-700/30" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Change Password</div>
                <div className="text-sm text-amber-200/70">Update your account password</div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-600 text-amber-100 hover:bg-amber-800/50 bg-transparent"
              >
                Change
              </Button>
            </div>
            <Separator className="bg-amber-700/30" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Two-Factor Authentication</div>
                <div className="text-sm text-amber-200/70">Add extra security to your account</div>
              </div>
              <Switch checked={false} className="data-[state=checked]:bg-amber-600" />
            </div>
          </CardContent>
        </Card>

        {/* App Preferences */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-amber-100 flex items-center gap-2">
              <Palette className="h-5 w-5" />
              App Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Dark Mode</div>
                <div className="text-sm text-amber-200/70">Toggle dark/light theme</div>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} className="data-[state=checked]:bg-amber-600" />
            </div>
            <Separator className="bg-amber-700/30" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Language</div>
                <div className="text-sm text-amber-200/70">Choose your preferred language</div>
              </div>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-32 bg-amber-900/50 border-amber-600 text-amber-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-amber-900 border-amber-600">
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="te">తెలుగు</SelectItem>
                  <SelectItem value="ta">தமிழ்</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Separator className="bg-amber-700/30" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Currency</div>
                <div className="text-sm text-amber-200/70">Select your preferred currency</div>
              </div>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className="w-32 bg-amber-900/50 border-amber-600 text-amber-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-amber-900 border-amber-600">
                  <SelectItem value="INR">₹ INR</SelectItem>
                  <SelectItem value="USD">$ USD</SelectItem>
                  <SelectItem value="EUR">€ EUR</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-amber-100 flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Push Notifications</div>
                <div className="text-sm text-amber-200/70">Receive notifications about bets and promotions</div>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
                className="data-[state=checked]:bg-amber-600"
              />
            </div>
            <Separator className="bg-amber-700/30" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Sound Effects</div>
                <div className="text-sm text-amber-200/70">Play sounds for wins and notifications</div>
              </div>
              <Switch
                checked={soundEffects}
                onCheckedChange={setSoundEffects}
                className="data-[state=checked]:bg-amber-600"
              />
            </div>
            <Separator className="bg-amber-700/30" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Email Notifications</div>
                <div className="text-sm text-amber-200/70">Receive promotional emails</div>
              </div>
              <Switch checked={true} className="data-[state=checked]:bg-amber-600" />
            </div>
          </CardContent>
        </Card>

        {/* Payment & Security */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-amber-100 flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment & Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Payment Methods</div>
                <div className="text-sm text-amber-200/70">Manage your payment options</div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-600 text-amber-100 hover:bg-amber-800/50 bg-transparent"
              >
                Manage
              </Button>
            </div>
            <Separator className="bg-amber-700/30" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Transaction History</div>
                <div className="text-sm text-amber-200/70">View your deposit and withdrawal history</div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-600 text-amber-100 hover:bg-amber-800/50 bg-transparent"
              >
                View
              </Button>
            </div>
            <Separator className="bg-amber-700/30" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Betting Limits</div>
                <div className="text-sm text-amber-200/70">Set daily, weekly, and monthly limits</div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-600 text-amber-100 hover:bg-amber-800/50 bg-transparent"
              >
                Set Limits
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Support & Legal */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-amber-100 flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Support & Legal
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Help Center</div>
                <div className="text-sm text-amber-200/70">Get help and support</div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-600 text-amber-100 hover:bg-amber-800/50 bg-transparent"
              >
                Visit
              </Button>
            </div>
            <Separator className="bg-amber-700/30" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Terms & Conditions</div>
                <div className="text-sm text-amber-200/70">Read our terms of service</div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-600 text-amber-100 hover:bg-amber-800/50 bg-transparent"
              >
                Read
              </Button>
            </div>
            <Separator className="bg-amber-700/30" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-amber-100 font-medium">Privacy Policy</div>
                <div className="text-sm text-amber-200/70">Learn how we protect your data</div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-600 text-amber-100 hover:bg-amber-800/50 bg-transparent"
              >
                Read
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
        <Card className="bg-red-950/50 border-red-700/50">
          <CardContent className="pt-6">
            <Button variant="destructive" className="w-full bg-red-600 hover:bg-red-700 text-white" size="lg">
              <LogOut className="h-5 w-5 mr-2" />
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden">
        <BottomNavigation currentPage="preferences" />
      </div>
    </div>
  )
}
