import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HelpCircle, Search, User, CreditCard, Shield, Gamepad2 } from "lucide-react"

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-950 to-black">
      <Header />

      <div className="flex pt-16">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        <main className="flex-1 lg:ml-64 p-4 lg:p-6 pb-20 md:pb-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                <HelpCircle className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">FREQUENTLY ASKED QUESTIONS</h1>
            </div>

            {/* Search */}
            <Card className="bg-amber-950/50 border-amber-800 p-4 mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-amber-400" />
                <Input
                  placeholder="Search for answers..."
                  className="pl-10 bg-amber-900/50 border-amber-700 text-white placeholder:text-amber-300"
                />
              </div>
            </Card>

            <div className="space-y-8">
              {/* Account Questions */}
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <User className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Account & Registration</h2>
                </div>
                <Accordion type="single" collapsible className="space-y-2">
                  <AccordionItem value="account-1" className="border-amber-800">
                    <AccordionTrigger className="text-amber-200 hover:text-white">
                      How do I create an account?
                    </AccordionTrigger>
                    <AccordionContent className="text-amber-100 text-sm">
                      Click on the "Register" button, fill in your personal details, verify your email address, and
                      complete the account verification process. You must be 18+ years old to register.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="account-2" className="border-amber-800">
                    <AccordionTrigger className="text-amber-200 hover:text-white">
                      What documents do I need for verification?
                    </AccordionTrigger>
                    <AccordionContent className="text-amber-100 text-sm">
                      You&apos;ll need a government-issued photo ID (passport, driver&apos;s license, or national ID
                      card) and a proof of address document (utility bill, bank statement) not older than 3 months.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="account-3" className="border-amber-800">
                    <AccordionTrigger className="text-amber-200 hover:text-white">
                      Can I have multiple accounts?
                    </AccordionTrigger>
                    <AccordionContent className="text-amber-100 text-sm">
                      No, only one account per person, household, and IP address is allowed. Multiple accounts will
                      result in account suspension and forfeiture of funds.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>

              {/* Payment Questions */}
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <CreditCard className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Deposits & Withdrawals</h2>
                </div>
                <Accordion type="single" collapsible className="space-y-2">
                  <AccordionItem value="payment-1" className="border-amber-800">
                    <AccordionTrigger className="text-amber-200 hover:text-white">
                      What payment methods are accepted?
                    </AccordionTrigger>
                    <AccordionContent className="text-amber-100 text-sm">
                      We accept UPI, Net Banking, Credit/Debit Cards, Paytm, PhonePe, Google Pay, and various
                      cryptocurrencies. All transactions are secure and encrypted.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="payment-2" className="border-amber-800">
                    <AccordionTrigger className="text-amber-200 hover:text-white">
                      How long do withdrawals take?
                    </AccordionTrigger>
                    <AccordionContent className="text-amber-100 text-sm">
                      Withdrawals are processed within 24 hours. UPI and e-wallet withdrawals are instant, while bank
                      transfers may take 1-3 business days depending on your bank.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="payment-3" className="border-amber-800">
                    <AccordionTrigger className="text-amber-200 hover:text-white">
                      Are there any fees for deposits or withdrawals?
                    </AccordionTrigger>
                    <AccordionContent className="text-amber-100 text-sm">
                      Deposits are free of charge. Withdrawal fees may apply depending on the payment method. Check our
                      banking page for detailed fee structure.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>

              {/* Security Questions */}
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Security & Safety</h2>
                </div>
                <Accordion type="single" collapsible className="space-y-2">
                  <AccordionItem value="security-1" className="border-amber-800">
                    <AccordionTrigger className="text-amber-200 hover:text-white">
                      Is my personal information safe?
                    </AccordionTrigger>
                    <AccordionContent className="text-amber-100 text-sm">
                      Yes, we use 256-bit SSL encryption and follow strict data protection protocols. Your personal and
                      financial information is never shared with third parties.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="security-2" className="border-amber-800">
                    <AccordionTrigger className="text-amber-200 hover:text-white">
                      How do I enable two-factor authentication?
                    </AccordionTrigger>
                    <AccordionContent className="text-amber-100 text-sm">
                      Go to Account Settings &gt; Security &gt; Two-Factor Authentication. Download an authenticator
                      app, scan the QR code, and enter the verification code to enable 2FA.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>

              {/* Gaming Questions */}
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Gamepad2 className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Gaming & Betting</h2>
                </div>
                <Accordion type="single" collapsible className="space-y-2">
                  <AccordionItem value="gaming-1" className="border-amber-800">
                    <AccordionTrigger className="text-amber-200 hover:text-white">
                      What is the minimum bet amount?
                    </AccordionTrigger>
                    <AccordionContent className="text-amber-100 text-sm">
                      The minimum bet amount is ₹10 for most sports and casino games. Some premium games may have higher
                      minimum bets.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="gaming-2" className="border-amber-800">
                    <AccordionTrigger className="text-amber-200 hover:text-white">
                      Can I cancel a bet after placing it?
                    </AccordionTrigger>
                    <AccordionContent className="text-amber-100 text-sm">
                      Bets cannot be cancelled once confirmed. However, cash-out options are available for selected
                      sports betting markets before the event concludes.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>
            </div>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="preferences" />
    </div>
  )
}
