import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Card } from "@/components/ui/card"
import { FileText, Calendar, AlertTriangle } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-950 to-black">
      <Header />

      <div className="flex pt-16">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        <main className="flex-1 p-4 lg:p-6 pb-20 md:pb-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                <FileText className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">TERMS & CONDITIONS</h1>
            </div>

            <Card className="bg-amber-950/50 border-amber-800 p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-amber-500" />
                <p className="text-amber-200">Last Updated: January 15, 2024</p>
              </div>
              <div className="flex items-start gap-3 p-4 bg-amber-900/30 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
                <p className="text-amber-100 text-sm">
                  Please read these terms and conditions carefully before using our services. By accessing or using
                  ReddyClub365, you agree to be bound by these terms.
                </p>
              </div>
            </Card>

            <div className="space-y-6">
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>
                    By creating an account and using ReddyClub365 services, you acknowledge that you have read,
                    understood, and agree to be bound by these Terms and Conditions.
                  </p>
                  <p>
                    These terms constitute a legally binding agreement between you and ReddyClub365. If you do not agree
                    with any part of these terms, you must not use our services.
                  </p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">2. Eligibility</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>• You must be at least 18 years of age to use our services</p>
                  <p>• You must be legally eligible to participate in gambling activities in your jurisdiction</p>
                  <p>• You are responsible for ensuring compliance with local laws and regulations</p>
                  <p>• One account per person, household, and IP address is permitted</p>
                  <p>• You must provide accurate and complete information during registration</p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">3. Account Responsibilities</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>• You are responsible for maintaining the confidentiality of your account credentials</p>
                  <p>• You must notify us immediately of any unauthorized use of your account</p>
                  <p>• You are liable for all activities that occur under your account</p>
                  <p>• Account verification may be required before withdrawals are processed</p>
                  <p>• We reserve the right to suspend or terminate accounts that violate these terms</p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">4. Deposits and Withdrawals</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>• Minimum deposit amount is ₹100 unless otherwise specified</p>
                  <p>• All deposits must be made from accounts in your own name</p>
                  <p>• Withdrawals may be subject to verification procedures</p>
                  <p>• Processing times vary by payment method (instant to 5 business days)</p>
                  <p>• We reserve the right to request additional documentation for large transactions</p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">5. Betting Rules</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>• All bets are final once confirmed and cannot be cancelled</p>
                  <p>• Minimum bet amount is ₹10 for most markets</p>
                  <p>• Maximum bet limits apply and may vary by sport and market</p>
                  <p>• We reserve the right to void bets in case of obvious errors</p>
                  <p>• Settlement is based on official results from recognized governing bodies</p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">6. Responsible Gaming</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>• We promote responsible gambling and provide tools to help manage your gaming</p>
                  <p>• Deposit limits, loss limits, and session time limits are available</p>
                  <p>• Self-exclusion options are available for players who need a break</p>
                  <p>• We reserve the right to close accounts showing signs of problem gambling</p>
                  <p>• Support resources and helpline numbers are available on our website</p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">7. Prohibited Activities</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>• Using the platform for money laundering or other illegal activities</p>
                  <p>• Creating multiple accounts or sharing account access</p>
                  <p>• Using automated betting systems or bots</p>
                  <p>• Attempting to manipulate odds or exploit system vulnerabilities</p>
                  <p>• Providing false or misleading information</p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">8. Limitation of Liability</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>
                    ReddyClub365 shall not be liable for any indirect, incidental, special, or consequential damages
                    arising from your use of our services.
                  </p>
                  <p>
                    Our total liability to you for any claim shall not exceed the amount you have deposited in your
                    account in the 12 months preceding the claim.
                  </p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">9. Changes to Terms</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>
                    We reserve the right to modify these terms at any time. Changes will be posted on this page with an
                    updated revision date.
                  </p>
                  <p>Continued use of our services after changes are posted constitutes acceptance of the new terms.</p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">10. Contact Information</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>If you have any questions about these Terms and Conditions, please contact our support team:</p>
                  <p>• Email: legal@reddyclub365.com</p>
                  <p>• Phone: +91 9876543210</p>
                  <p>• Live Chat: Available 24/7 on our website</p>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="preferences" />
    </div>
  )
}
