import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MessageCircle, Clock, Send } from "lucide-react"

export default function ContactPage() {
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
                <Phone className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">CONTACT US</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contact Information */}
              <div className="lg:col-span-1 space-y-6">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-amber-500" />
                      <div>
                        <p className="text-white font-semibold">Phone Support</p>
                        <p className="text-amber-200 text-sm">+91 9876543210</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-amber-500" />
                      <div>
                        <p className="text-white font-semibold">Email Support</p>
                        <p className="text-amber-200 text-sm">support@reddyclub365.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MessageCircle className="w-5 h-5 text-amber-500" />
                      <div>
                        <p className="text-white font-semibold">Live Chat</p>
                        <p className="text-amber-200 text-sm">Available 24/7</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-amber-500" />
                      <div>
                        <p className="text-white font-semibold">Support Hours</p>
                        <p className="text-amber-200 text-sm">24/7 Customer Service</p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="bg-gradient-to-r from-green-600 to-emerald-600 border-0 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageCircle className="w-6 h-6 text-white" />
                    <h3 className="text-lg font-bold text-white">WhatsApp Support</h3>
                  </div>
                  <p className="text-white/80 text-sm mb-4">
                    Get instant help via WhatsApp for quick queries and support.
                  </p>
                  <Button className="bg-white text-green-600 hover:bg-gray-100 w-full">Chat on WhatsApp</Button>
                </Card>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <h3 className="text-xl font-bold text-white mb-6">Send us a Message</h3>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-amber-200 text-sm font-medium mb-2">Full Name *</label>
                        <Input
                          placeholder="Enter your full name"
                          className="bg-amber-900/50 border-amber-700 text-white placeholder:text-amber-300"
                        />
                      </div>
                      <div>
                        <label className="block text-amber-200 text-sm font-medium mb-2">Email Address *</label>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          className="bg-amber-900/50 border-amber-700 text-white placeholder:text-amber-300"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-amber-200 text-sm font-medium mb-2">Phone Number</label>
                        <Input
                          placeholder="Enter your phone number"
                          className="bg-amber-900/50 border-amber-700 text-white placeholder:text-amber-300"
                        />
                      </div>
                      <div>
                        <label className="block text-amber-200 text-sm font-medium mb-2">Subject *</label>
                        <Select>
                          <SelectTrigger className="bg-amber-900/50 border-amber-700 text-white">
                            <SelectValue placeholder="Select subject" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="account">Account Issues</SelectItem>
                            <SelectItem value="payment">Payment Support</SelectItem>
                            <SelectItem value="technical">Technical Support</SelectItem>
                            <SelectItem value="complaint">Complaint</SelectItem>
                            <SelectItem value="suggestion">Suggestion</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-amber-200 text-sm font-medium mb-2">Message *</label>
                      <Textarea
                        placeholder="Please describe your query in detail..."
                        rows={6}
                        className="bg-amber-900/50 border-amber-700 text-white placeholder:text-amber-300"
                      />
                    </div>

                    <Button className="bg-amber-600 hover:bg-amber-700 text-black w-full">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </Card>
              </div>
            </div>

            {/* FAQ Quick Links */}
            <Card className="bg-amber-950/50 border-amber-800 p-6 mt-8">
              <h3 className="text-xl font-bold text-white mb-4">Quick Help</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                >
                  Account Verification
                </Button>
                <Button
                  variant="outline"
                  className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                >
                  Deposit Issues
                </Button>
                <Button
                  variant="outline"
                  className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                >
                  Withdrawal Help
                </Button>
              </div>
            </Card>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="preferences" />
    </div>
  )
}
