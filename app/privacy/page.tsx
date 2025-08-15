import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Card } from "@/components/ui/card"
import { Shield, Eye, Lock, Database, UserCheck, AlertCircle } from "lucide-react"

export default function PrivacyPage() {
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
                <Shield className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">PRIVACY POLICY</h1>
            </div>

            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 p-6 mb-6">
              <div className="flex items-start gap-3">
                <Lock className="w-6 h-6 text-white mt-1" />
                <div>
                  <h2 className="text-xl font-bold text-white mb-2">Your Privacy Matters</h2>
                  <p className="text-white/90 text-sm">
                    We are committed to protecting your personal information and privacy. This policy explains how we
                    collect, use, and safeguard your data when you use ReddyClub365 services.
                  </p>
                </div>
              </div>
            </Card>

            <div className="space-y-6">
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Information We Collect</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-amber-400 mb-2">Personal Information</h3>
                    <ul className="space-y-1 text-amber-100 text-sm">
                      <li>• Full name, date of birth, and contact details</li>
                      <li>• Government-issued identification documents</li>
                      <li>• Address and proof of residence</li>
                      <li>• Payment method information and transaction history</li>
                      <li>• Communication preferences and marketing consents</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-amber-400 mb-2">Technical Information</h3>
                    <ul className="space-y-1 text-amber-100 text-sm">
                      <li>• IP address, device information, and browser type</li>
                      <li>• Login times, pages visited, and user interactions</li>
                      <li>• Cookies and similar tracking technologies</li>
                      <li>• Geolocation data (where permitted)</li>
                    </ul>
                  </div>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">How We Use Your Information</h2>
                </div>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>
                    • <strong>Account Management:</strong> Creating and maintaining your account, processing
                    transactions
                  </p>
                  <p>
                    • <strong>Security:</strong> Preventing fraud, money laundering, and unauthorized access
                  </p>
                  <p>
                    • <strong>Compliance:</strong> Meeting legal and regulatory requirements
                  </p>
                  <p>
                    • <strong>Customer Service:</strong> Providing support and responding to inquiries
                  </p>
                  <p>
                    • <strong>Marketing:</strong> Sending promotional offers and updates (with your consent)
                  </p>
                  <p>
                    • <strong>Analytics:</strong> Improving our services and user experience
                  </p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <UserCheck className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Information Sharing</h2>
                </div>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>
                    We do not sell, trade, or rent your personal information to third parties. We may share your
                    information only in the following circumstances:
                  </p>
                  <p>
                    • <strong>Service Providers:</strong> Trusted partners who help us operate our platform
                  </p>
                  <p>
                    • <strong>Legal Requirements:</strong> When required by law or to protect our rights
                  </p>
                  <p>
                    • <strong>Payment Processors:</strong> To process deposits and withdrawals securely
                  </p>
                  <p>
                    • <strong>Regulatory Bodies:</strong> For compliance with gambling regulations
                  </p>
                  <p>
                    • <strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets
                  </p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Lock className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Data Security</h2>
                </div>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>We implement industry-standard security measures to protect your information:</p>
                  <p>
                    • <strong>Encryption:</strong> 256-bit SSL encryption for all data transmission
                  </p>
                  <p>
                    • <strong>Secure Storage:</strong> Encrypted databases with restricted access
                  </p>
                  <p>
                    • <strong>Regular Audits:</strong> Security assessments and vulnerability testing
                  </p>
                  <p>
                    • <strong>Access Controls:</strong> Limited employee access on a need-to-know basis
                  </p>
                  <p>
                    • <strong>Monitoring:</strong> 24/7 security monitoring and incident response
                  </p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <AlertCircle className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Your Rights</h2>
                </div>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>You have the following rights regarding your personal information:</p>
                  <p>
                    • <strong>Access:</strong> Request a copy of the personal data we hold about you
                  </p>
                  <p>
                    • <strong>Correction:</strong> Update or correct inaccurate information
                  </p>
                  <p>
                    • <strong>Deletion:</strong> Request deletion of your personal data (subject to legal requirements)
                  </p>
                  <p>
                    • <strong>Portability:</strong> Receive your data in a structured, machine-readable format
                  </p>
                  <p>
                    • <strong>Objection:</strong> Object to processing of your data for marketing purposes
                  </p>
                  <p>
                    • <strong>Restriction:</strong> Request limitation of processing in certain circumstances
                  </p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">Cookies and Tracking</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>We use cookies and similar technologies to enhance your experience:</p>
                  <p>
                    • <strong>Essential Cookies:</strong> Required for basic website functionality
                  </p>
                  <p>
                    • <strong>Performance Cookies:</strong> Help us analyze website usage and performance
                  </p>
                  <p>
                    • <strong>Functional Cookies:</strong> Remember your preferences and settings
                  </p>
                  <p>
                    • <strong>Marketing Cookies:</strong> Used to deliver relevant advertisements
                  </p>
                  <p>You can manage cookie preferences through your browser settings.</p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">Data Retention</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>We retain your personal information for as long as necessary to:</p>
                  <p>• Provide our services and maintain your account</p>
                  <p>• Comply with legal and regulatory requirements</p>
                  <p>• Resolve disputes and enforce our agreements</p>
                  <p>• Prevent fraud and ensure platform security</p>
                  <p>Account data is typically retained for 7 years after account closure for regulatory compliance.</p>
                </div>
              </Card>

              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">Contact Us</h2>
                <div className="space-y-3 text-amber-100 text-sm">
                  <p>If you have questions about this Privacy Policy or wish to exercise your rights, contact us:</p>
                  <p>
                    • <strong>Email:</strong> privacy@reddyclub365.com
                  </p>
                  <p>
                    • <strong>Phone:</strong> +91 9876543210
                  </p>
                  <p>
                    • <strong>Address:</strong> Data Protection Officer, ReddyClub365
                  </p>
                  <p>
                    • <strong>Live Chat:</strong> Available 24/7 on our website
                  </p>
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
