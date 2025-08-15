import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Gift, Users, TrendingUp, Star, Clock, CheckCircle } from "lucide-react"

export default function PromotionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-950 to-black">
      <Header />

      <div className="flex pt-16">
        {/* Desktop sidebar - hidden on mobile */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Main content with proper responsive margins */}
        <main className="flex-1 p-4 lg:p-6 pb-20 md:pb-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                <Gift className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">PROMOTIONS</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-8">
              {/* Welcome Bonus Card */}
              <Card className="relative overflow-hidden bg-gradient-to-r from-orange-400 via-amber-500 to-yellow-400 border-0 h-56 lg:h-64">
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative p-4 lg:p-6 h-full flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl lg:text-2xl font-bold text-black mb-2">WELCOME BONUS</h2>
                    <div className="space-y-1">
                      <p className="text-2xl lg:text-3xl font-bold text-white">GET</p>
                      <p className="text-xl lg:text-2xl font-bold text-red-600">Bonus 500%</p>
                      <p className="text-lg lg:text-xl font-bold text-black">Upto ₹2,500</p>
                    </div>
                  </div>
                  <Button className="bg-amber-600 hover:bg-amber-700 text-black font-bold w-fit text-sm lg:text-base">
                    Know More
                  </Button>
                </div>
                <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-black/30 to-transparent" />
              </Card>

              {/* Affiliate Marketing Card */}
              <Card className="relative overflow-hidden bg-gradient-to-r from-amber-600 via-yellow-500 to-orange-400 border-0 h-56 lg:h-64">
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative p-4 lg:p-6 h-full flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl lg:text-2xl font-bold text-black mb-4">AFFILIATE MARKETING</h2>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 lg:w-8 lg:h-8 bg-white/20 rounded-lg flex items-center justify-center">
                        <Users className="w-3 h-3 lg:w-4 lg:h-4 text-white" />
                      </div>
                      <div className="w-6 h-6 lg:w-8 lg:h-8 bg-white/20 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-3 h-3 lg:w-4 lg:h-4 text-white" />
                      </div>
                      <div className="w-6 h-6 lg:w-8 lg:h-8 bg-white/20 rounded-lg flex items-center justify-center">
                        <Star className="w-3 h-3 lg:w-4 lg:h-4 text-white" />
                      </div>
                    </div>
                    <p className="text-lg lg:text-xl font-bold text-white">Join Our Affiliate</p>
                    <p className="text-lg lg:text-xl font-bold text-white">Program</p>
                  </div>
                  <Button className="bg-amber-600 hover:bg-amber-700 text-black font-bold w-fit text-sm lg:text-base">
                    Know More
                  </Button>
                </div>
              </Card>
            </div>

            <div className="space-y-6 lg:space-y-8">
              {/* Active Promotions */}
              <section>
                <h2 className="text-lg lg:text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 lg:w-5 lg:h-5 text-amber-500" />
                  Active Promotions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      title: "Daily Cashback",
                      description: "Get 10% cashback on all losses",
                      badge: "Daily",
                      color: "from-blue-600 to-purple-600",
                    },
                    {
                      title: "Weekend Bonus",
                      description: "50% extra bonus on weekends",
                      badge: "Weekend",
                      color: "from-green-600 to-teal-600",
                    },
                    {
                      title: "Loyalty Rewards",
                      description: "Earn points for every bet",
                      badge: "Ongoing",
                      color: "from-purple-600 to-pink-600",
                    },
                  ].map((promo, index) => (
                    <Card key={index} className={`bg-gradient-to-br ${promo.color} border-0 p-4`}>
                      <div className="flex justify-between items-start mb-3">
                        <Badge variant="secondary" className="bg-white/20 text-white text-xs">
                          {promo.badge}
                        </Badge>
                        <CheckCircle className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                      </div>
                      <h3 className="font-bold text-white mb-2 text-sm lg:text-base">{promo.title}</h3>
                      <p className="text-white/80 text-xs lg:text-sm mb-4">{promo.description}</p>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-white/20 hover:bg-white/30 text-white text-xs"
                      >
                        Claim Now
                      </Button>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Terms and Conditions */}
              <section>
                <h2 className="text-lg lg:text-xl font-bold text-white mb-4">Terms & Conditions</h2>
                <Card className="bg-amber-950/50 border-amber-800 p-4 lg:p-6">
                  <div className="space-y-2 lg:space-y-3 text-amber-100">
                    <p className="text-xs lg:text-sm">• Welcome bonus is valid for new users only</p>
                    <p className="text-xs lg:text-sm">• Minimum deposit of ₹100 required to claim bonus</p>
                    <p className="text-xs lg:text-sm">• Wagering requirement: 35x bonus amount</p>
                    <p className="text-xs lg:text-sm">• Bonus expires after 30 days if not used</p>
                    <p className="text-xs lg:text-sm">• Terms and conditions apply to all promotions</p>
                  </div>
                </Card>
              </section>
            </div>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="promotions" />
    </div>
  )
}
