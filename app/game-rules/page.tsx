import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Trophy, Target, Dice1, Spade, Users } from "lucide-react"

export default function GameRulesPage() {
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
                <BookOpen className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">GAME RULES</h1>
            </div>

            <Tabs defaultValue="sports" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 bg-amber-950/50 border border-amber-800">
                <TabsTrigger value="sports" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Sports Betting
                </TabsTrigger>
                <TabsTrigger value="casino" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Casino Games
                </TabsTrigger>
                <TabsTrigger
                  value="general"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  General Rules
                </TabsTrigger>
              </TabsList>

              <TabsContent value="sports" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Trophy className="w-6 h-6 text-amber-500" />
                      <h3 className="text-xl font-bold text-white">Cricket Betting</h3>
                    </div>
                    <div className="space-y-3 text-amber-100">
                      <p className="text-sm">• Match Winner: Bet on which team will win the match</p>
                      <p className="text-sm">• Top Batsman: Predict the highest run scorer</p>
                      <p className="text-sm">• Total Runs: Bet on over/under total runs scored</p>
                      <p className="text-sm">• Toss Winner: Predict which team wins the toss</p>
                      <p className="text-sm">• Man of the Match: Bet on the best player</p>
                    </div>
                    <Badge className="mt-4 bg-green-600/20 text-green-400">Most Popular</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Target className="w-6 h-6 text-amber-500" />
                      <h3 className="text-xl font-bold text-white">Football Betting</h3>
                    </div>
                    <div className="space-y-3 text-amber-100">
                      <p className="text-sm">• Match Result: 1X2 betting (Home/Draw/Away)</p>
                      <p className="text-sm">• Both Teams to Score: Yes/No betting</p>
                      <p className="text-sm">• Over/Under Goals: Total goals in the match</p>
                      <p className="text-sm">• Correct Score: Exact final score prediction</p>
                      <p className="text-sm">• First Goal Scorer: Who scores first</p>
                    </div>
                    <Badge className="mt-4 bg-blue-600/20 text-blue-400">Live Available</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="w-6 h-6 text-amber-500" />
                      <h3 className="text-xl font-bold text-white">Tennis Betting</h3>
                    </div>
                    <div className="space-y-3 text-amber-100">
                      <p className="text-sm">• Match Winner: Straight win betting</p>
                      <p className="text-sm">• Set Betting: Exact set score prediction</p>
                      <p className="text-sm">• Total Games: Over/under total games</p>
                      <p className="text-sm">• First Set Winner: Who wins the first set</p>
                      <p className="text-sm">• Handicap Betting: Games handicap markets</p>
                    </div>
                    <Badge className="mt-4 bg-purple-600/20 text-purple-400">High Odds</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Dice1 className="w-6 h-6 text-amber-500" />
                      <h3 className="text-xl font-bold text-white">Live Betting Rules</h3>
                    </div>
                    <div className="space-y-3 text-amber-100">
                      <p className="text-sm">• Odds change in real-time during the match</p>
                      <p className="text-sm">• Bets accepted until market suspension</p>
                      <p className="text-sm">• Cash out available on selected markets</p>
                      <p className="text-sm">• Live streaming available for major events</p>
                      <p className="text-sm">• Statistics updated every few seconds</p>
                    </div>
                    <Badge className="mt-4 bg-red-600/20 text-red-400">Real-time</Badge>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="casino" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Spade className="w-6 h-6 text-amber-500" />
                      <h3 className="text-xl font-bold text-white">Blackjack Rules</h3>
                    </div>
                    <div className="space-y-3 text-amber-100">
                      <p className="text-sm">• Goal: Get as close to 21 without going over</p>
                      <p className="text-sm">• Face cards worth 10, Aces worth 1 or 11</p>
                      <p className="text-sm">• Hit: Take another card</p>
                      <p className="text-sm">• Stand: Keep your current total</p>
                      <p className="text-sm">• Double Down: Double bet, take one card</p>
                      <p className="text-sm">• Split: Separate pairs into two hands</p>
                    </div>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Target className="w-6 h-6 text-amber-500" />
                      <h3 className="text-xl font-bold text-white">Roulette Rules</h3>
                    </div>
                    <div className="space-y-3 text-amber-100">
                      <p className="text-sm">• European Roulette: 37 numbers (0-36)</p>
                      <p className="text-sm">• American Roulette: 38 numbers (0, 00, 1-36)</p>
                      <p className="text-sm">• Red/Black: Even money payout (1:1)</p>
                      <p className="text-sm">• Straight Up: Single number bet (35:1)</p>
                      <p className="text-sm">• Split Bet: Two adjacent numbers (17:1)</p>
                      <p className="text-sm">• Corner Bet: Four numbers (8:1)</p>
                    </div>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Dice1 className="w-6 h-6 text-amber-500" />
                      <h3 className="text-xl font-bold text-white">Slot Machine Rules</h3>
                    </div>
                    <div className="space-y-3 text-amber-100">
                      <p className="text-sm">• Match symbols across paylines to win</p>
                      <p className="text-sm">• Wild symbols substitute for other symbols</p>
                      <p className="text-sm">• Scatter symbols trigger bonus features</p>
                      <p className="text-sm">• Free spins multiply your winnings</p>
                      <p className="text-sm">• Progressive jackpots grow with each bet</p>
                      <p className="text-sm">• RTP (Return to Player) varies by game</p>
                    </div>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="w-6 h-6 text-amber-500" />
                      <h3 className="text-xl font-bold text-white">Live Casino Rules</h3>
                    </div>
                    <div className="space-y-3 text-amber-100">
                      <p className="text-sm">• Real dealers via HD video streaming</p>
                      <p className="text-sm">• Chat with dealers and other players</p>
                      <p className="text-sm">• Betting time limits for each round</p>
                      <p className="text-sm">• Multiple camera angles available</p>
                      <p className="text-sm">• Game history and statistics provided</p>
                      <p className="text-sm">• Side bets available on most games</p>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="general" className="space-y-6">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <h3 className="text-xl font-bold text-white mb-4">General Betting Rules</h3>
                  <div className="space-y-4 text-amber-100">
                    <div>
                      <h4 className="font-semibold text-amber-400 mb-2">Account Rules</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• One account per person, household, and IP address</li>
                        <li>• Must be 18+ years old to create an account</li>
                        <li>• Account verification required for withdrawals</li>
                        <li>• Responsible gambling tools available</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-amber-400 mb-2">Betting Limits</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Minimum bet: ₹10 for most markets</li>
                        <li>• Maximum bet varies by sport and market</li>
                        <li>• Daily, weekly, and monthly limits available</li>
                        <li>• VIP customers may have higher limits</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-amber-400 mb-2">Settlement Rules</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Bets settled based on official results</li>
                        <li>• Dead heat rules apply where applicable</li>
                        <li>• Abandoned matches void unless stated otherwise</li>
                        <li>• Winnings credited within 24 hours</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="preferences" />
    </div>
  )
}
