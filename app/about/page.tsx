import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Card } from "@/components/ui/card"
import { Info, Users, Shield, Trophy, Globe, Award } from "lucide-react"

export default function AboutPage() {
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
                <Info className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">ABOUT US</h1>
            </div>

            <div className="space-y-8">
              {/* Hero Section */}
              <Card className="bg-gradient-to-r from-amber-600 to-orange-600 border-0 p-8">
                <div className="text-center">
                  <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">REDDYCLUB365</h2>
                  <p className="text-lg text-black/80 max-w-3xl mx-auto">
                    Your premier destination for online sports betting and casino gaming. We provide a secure, exciting,
                    and responsible gaming environment for players worldwide.
                  </p>
                </div>
              </Card>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-8 h-8 text-amber-500" />
                    <h3 className="text-xl font-bold text-white">Secure & Licensed</h3>
                  </div>
                  <p className="text-amber-100 text-sm">
                    Fully licensed and regulated gaming platform with advanced security measures to protect your
                    personal and financial information.
                  </p>
                </Card>

                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Trophy className="w-8 h-8 text-amber-500" />
                    <h3 className="text-xl font-bold text-white">Premium Experience</h3>
                  </div>
                  <p className="text-amber-100 text-sm">
                    Cutting-edge technology delivers seamless gaming experience with live betting, real-time odds, and
                    instant payouts.
                  </p>
                </Card>

                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-8 h-8 text-amber-500" />
                    <h3 className="text-xl font-bold text-white">24/7 Support</h3>
                  </div>
                  <p className="text-amber-100 text-sm">
                    Dedicated customer support team available round the clock to assist with any queries or concerns you
                    may have.
                  </p>
                </Card>
              </div>

              {/* Company Stats */}
              <Card className="bg-amber-950/50 border-amber-800 p-8">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Our Achievements</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-500 mb-2">500K+</div>
                    <div className="text-amber-200 text-sm">Active Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-500 mb-2">50+</div>
                    <div className="text-amber-200 text-sm">Sports Markets</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-500 mb-2">1000+</div>
                    <div className="text-amber-200 text-sm">Casino Games</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-500 mb-2">99.9%</div>
                    <div className="text-amber-200 text-sm">Uptime</div>
                  </div>
                </div>
              </Card>

              {/* Mission & Vision */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Globe className="w-6 h-6 text-amber-500" />
                    Our Mission
                  </h3>
                  <p className="text-amber-100 text-sm leading-relaxed">
                    To provide the most exciting, secure, and fair online gaming experience while promoting responsible
                    gambling practices. We strive to be the leading platform that combines innovation with integrity.
                  </p>
                </Card>

                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Award className="w-6 h-6 text-amber-500" />
                    Our Vision
                  </h3>
                  <p className="text-amber-100 text-sm leading-relaxed">
                    To become the world's most trusted and innovative online gaming destination, setting new standards
                    for customer satisfaction, security, and responsible gaming practices.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="preferences" />
    </div>
  )
}
