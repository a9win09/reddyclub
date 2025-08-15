"use client"

import { useState } from "react"
import { ArrowLeft, CreditCard, Smartphone, Building, Wallet, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Header from "@/components/header"
import BottomNavigation from "@/components/bottom-navigation"
import Link from "next/link"

export default function DepositPage() {
  const [amount, setAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("upi")
  const [isProcessing, setIsProcessing] = useState(false)

  const quickAmounts = [500, 1000, 2000, 5000, 10000, 25000]

  const paymentMethods = [
    { id: "upi", name: "UPI", icon: Smartphone, description: "PhonePe, GPay, Paytm", fee: "Free", time: "Instant" },
    {
      id: "netbanking",
      name: "Net Banking",
      icon: Building,
      description: "All major banks",
      fee: "Free",
      time: "5-10 mins",
    },
    {
      id: "card",
      name: "Debit/Credit Card",
      icon: CreditCard,
      description: "Visa, Mastercard",
      fee: "2%",
      time: "Instant",
    },
    {
      id: "wallet",
      name: "E-Wallet",
      icon: Wallet,
      description: "Paytm, PhonePe Wallet",
      fee: "Free",
      time: "Instant",
    },
  ]

  const handleDeposit = () => {
    setIsProcessing(true)
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false)
      // Handle success/error
    }, 2000)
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
            <h1 className="text-2xl font-bold text-amber-100">Deposit Funds</h1>
            <p className="text-amber-200/70">Add money to your account</p>
          </div>
        </div>

        {/* Current Balance */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-sm text-amber-200/70 mb-1">Current Balance</div>
              <div className="text-3xl font-bold text-amber-100">₹0.00</div>
              <Badge variant="secondary" className="bg-amber-600/20 text-amber-300 mt-2">
                Available for betting
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Amount Selection */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-amber-100">Enter Amount</CardTitle>
            <CardDescription className="text-amber-200/70">
              Minimum deposit: ₹100 | Maximum deposit: ₹1,00,000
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
                {quickAmounts.map((quickAmount) => (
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
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card className="bg-amber-950/50 border-amber-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-amber-100">Payment Method</CardTitle>
            <CardDescription className="text-amber-200/70">Choose your preferred payment option</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
              {paymentMethods.map((method) => (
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

        {/* Bonus Information */}
        <Card className="bg-green-950/50 border-green-700/50 mb-6">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
              <div>
                <div className="text-green-100 font-medium">Deposit Bonus Available!</div>
                <div className="text-sm text-green-200/70 mt-1">
                  Get 100% bonus up to ₹10,000 on your first deposit. Bonus will be credited instantly.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <Card className="bg-blue-950/50 border-blue-700/50 mb-6">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-blue-400 mt-0.5" />
              <div>
                <div className="text-blue-100 font-medium">Secure Transaction</div>
                <div className="text-sm text-blue-200/70 mt-1">
                  All transactions are encrypted and secure. Your payment information is never stored on our servers.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Deposit Button */}
        <Button
          onClick={handleDeposit}
          disabled={!amount || Number.parseFloat(amount) < 100 || isProcessing}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg font-semibold"
          size="lg"
        >
          {isProcessing ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </div>
          ) : (
            `Deposit ₹${amount || "0"}`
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
