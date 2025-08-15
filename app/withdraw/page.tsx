"use client"

import { useState } from "react"
import { ArrowLeft, CreditCard, Building, Smartphone, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Header from "@/components/header"
import BottomNavigation from "@/components/bottom-navigation"
import Link from "next/link"

export default function WithdrawPage() {
  const [amount, setAmount] = useState("")
  const [withdrawMethod, setWithdrawMethod] = useState("bank")
  const [isProcessing, setIsProcessing] = useState(false)

  const withdrawMethods = [
    {
      id: "bank",
      name: "Bank Transfer",
      icon: Building,
      description: "Direct to bank account",
      fee: "Free",
      time: "1-3 hours",
    },
    { id: "upi", name: "UPI", icon: Smartphone, description: "PhonePe, GPay, Paytm", fee: "Free", time: "Instant" },
    { id: "card", name: "Debit Card", icon: CreditCard, description: "Visa, Mastercard", fee: "₹10", time: "30 mins" },
  ]

  const recentWithdrawals = [
    { id: 1, amount: 5000, method: "Bank Transfer", status: "completed", date: "2024-01-15", time: "14:30" },
    { id: 2, amount: 2500, method: "UPI", status: "pending", date: "2024-01-14", time: "10:15" },
    { id: 3, amount: 1000, method: "UPI", status: "completed", date: "2024-01-13", time: "16:45" },
  ]

  const handleWithdraw = () => {
    setIsProcessing(true)
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false)
      // Handle success/error
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-400"
      case "pending":
        return "text-yellow-400"
      case "failed":
        return "text-red-400"
      default:
        return "text-amber-400"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return CheckCircle
      case "pending":
        return Clock
      case "failed":
        return AlertTriangle
      default:
        return Clock
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900">
      <Header />

      <div className="max-w-2xl mx-auto p-4 md:p-6 pb-24 md:pb-6 pt-20">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-amber-100 hover:bg-amber-800/50">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-amber-100">Withdraw Funds</h1>
            <p className="text-amber-200/70">Transfer money to your account</p>
          </div>
        </div>

        {/* Available Balance */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-sm text-amber-200/70 mb-1">Available Balance</div>
              <div className="text-3xl font-bold text-amber-100">₹15,750.00</div>
              <Badge variant="secondary" className="bg-green-600/20 text-green-300 mt-2">
                Available for withdrawal
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Amount Selection */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-amber-100">Withdrawal Amount</CardTitle>
            <CardDescription className="text-amber-200/70">
              Minimum withdrawal: ₹500 | Maximum withdrawal: ₹50,000 per day
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="amount" className="text-amber-100">
                Amount (₹)
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-amber-900/50 border-amber-600 text-amber-100 placeholder:text-amber-300/50 mt-1"
              />
            </div>

            {/* Quick Amount Buttons */}
            <div>
              <Label className="text-amber-100 text-sm">Quick Select</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {[1000, 2500, 5000, 10000, 15000].map((quickAmount) => (
                  <Button
                    key={quickAmount}
                    variant="outline"
                    size="sm"
                    onClick={() => setAmount(quickAmount.toString())}
                    className="border-amber-600 text-amber-100 hover:bg-amber-800/50 bg-transparent"
                  >
                    ₹{quickAmount.toLocaleString()}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAmount("15750")}
                  className="border-amber-600 text-amber-100 hover:bg-amber-800/50 bg-transparent"
                >
                  All
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Withdrawal Methods */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-amber-100">Withdrawal Method</CardTitle>
            <CardDescription className="text-amber-200/70">Choose your preferred withdrawal option</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup value={withdrawMethod} onValueChange={setWithdrawMethod} className="space-y-3">
              {withdrawMethods.map((method) => (
                <div
                  key={method.id}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-amber-700/30 hover:bg-amber-900/30"
                >
                  <RadioGroupItem value={method.id} id={method.id} className="border-amber-600 text-amber-600" />
                  <method.icon className="h-5 w-5 text-amber-400" />
                  <div className="flex-1">
                    <Label htmlFor={method.id} className="text-amber-100 font-medium cursor-pointer">
                      {method.name}
                    </Label>
                    <div className="text-sm text-amber-200/70">{method.description}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-amber-100">Fee: {method.fee}</div>
                    <div className="text-xs text-amber-200/70">{method.time}</div>
                  </div>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Important Notice */}
        <Card className="bg-orange-950/50 border-orange-700/50 mb-6">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-orange-400 mt-0.5" />
              <div>
                <div className="text-orange-100 font-medium">Important Notice</div>
                <div className="text-sm text-orange-200/70 mt-1">
                  • Withdrawals are processed within the specified time frame
                  <br />• Ensure your account details are correct to avoid delays
                  <br />• You can only withdraw to verified payment methods
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Withdrawals */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-amber-100">Recent Withdrawals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentWithdrawals.map((withdrawal) => {
                const StatusIcon = getStatusIcon(withdrawal.status)
                return (
                  <div key={withdrawal.id} className="flex items-center justify-between p-3 bg-amber-900/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <StatusIcon className={`h-4 w-4 ${getStatusColor(withdrawal.status)}`} />
                      <div>
                        <div className="text-amber-100 font-medium">₹{withdrawal.amount.toLocaleString()}</div>
                        <div className="text-sm text-amber-200/70">{withdrawal.method}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-medium capitalize ${getStatusColor(withdrawal.status)}`}>
                        {withdrawal.status}
                      </div>
                      <div className="text-xs text-amber-200/70">
                        {withdrawal.date} {withdrawal.time}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Withdraw Button */}
        <Button
          onClick={handleWithdraw}
          disabled={!amount || Number.parseFloat(amount) < 500 || Number.parseFloat(amount) > 15750 || isProcessing}
          className="w-full bg-orange-600 hover:bg-orange-700 text-white py-6 text-lg font-semibold"
          size="lg"
        >
          {isProcessing ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </div>
          ) : (
            `Withdraw ₹${amount || "0"}`
          )}
        </Button>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden">
        <BottomNavigation currentPage="home" />
      </div>
    </div>
  )
}
