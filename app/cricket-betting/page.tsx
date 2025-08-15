import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Clock, TrendingUp, Users, Target, Star } from "lucide-react"

export default function CricketBettingPage() {
  const matches = [
    {
      id: 1,
      team1: "India",
      team2: "Australia",
      league: "Test Series",
      time: "10:30 AM",
      status: "Live",
      odds: { team1: 2.1, draw: 3.2, team2: 2.8 },
      viewers: "45.2K",
    },
    {
      id: 2,
      team1: "England",
      team2: "Pakistan",
      league: "ODI Series",
      time: "2:00 PM",
      status: "Upcoming",
      odds: { team1: 1.8, draw: 4.1, team2: 2.2 },
      viewers: "32.1K",
    },
    {
      id: 3,
      team1: "South Africa",
      team2: "New Zealand",
      league: "T20 Series",
      time: "6:30 PM",
      status: "Upcoming",
      odds: { team1: 2.3, draw: 3.8, team2: 1.9 },
      viewers: "28.5K",
    },
  ]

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
                <Trophy className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">CRICKET BETTING</h1>
            </div>

            {/* Featured Match */}
            <Card className="bg-gradient-to-r from-green-600 to-emerald-600 border-0 p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-red-600 text-white">LIVE</Badge>
                <div className="flex items-center gap-2 text-white">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">45.2K watching</span>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">India</h3>
                  <p className="text-white/80">287/4 (45.2 overs)</p>
                </div>
                <div className="text-center">
                  <p className="text-white/80 text-sm mb-2">Test Match - Day 2</p>
                  <p className="text-xl font-bold text-white">VS</p>
                  <Button className="bg-white text-green-600 hover:bg-gray-100 mt-4">Watch Live & Bet</Button>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Australia</h3>
                  <p className="text-white/80">Yet to bat</p>
                </div>
              </div>
            </Card>

            <Tabs defaultValue="upcoming" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-amber-950/50 border border-amber-800">
                <TabsTrigger
                  value="upcoming"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Upcoming
                </TabsTrigger>
                <TabsTrigger value="live" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Live
                </TabsTrigger>
                <TabsTrigger
                  value="popular"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Popular
                </TabsTrigger>
                <TabsTrigger
                  value="markets"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Markets
                </TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming" className="space-y-4">
                {matches.map((match) => (
                  <Card key={match.id} className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                            {match.league}
                          </Badge>
                          <div className="flex items-center gap-1 text-amber-400">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm">{match.time}</span>
                          </div>
                          <div className="flex items-center gap-1 text-amber-400">
                            <Users className="w-4 h-4" />
                            <span className="text-sm">{match.viewers}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-white font-semibold">{match.team1}</span>
                          <span className="text-amber-400">vs</span>
                          <span className="text-white font-semibold">{match.team2}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                        >
                          {match.team1} {match.odds.team1}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                        >
                          Draw {match.odds.draw}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                        >
                          {match.team2} {match.odds.team2}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="live" className="space-y-4">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="text-center py-8">
                    <Trophy className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Live Matches</h3>
                    <p className="text-amber-200">Check back during match hours for live betting opportunities</p>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="popular" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Star className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">Match Winner</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      Bet on which team will win the match. Available for all formats.
                    </p>
                    <Badge className="bg-green-600/20 text-green-400">Most Popular</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Target className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">Top Batsman</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      Predict which player will score the most runs in the match.
                    </p>
                    <Badge className="bg-blue-600/20 text-blue-400">High Odds</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <TrendingUp className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">Total Runs</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">Bet on over/under total runs scored in the match.</p>
                    <Badge className="bg-purple-600/20 text-purple-400">Live Available</Badge>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="markets" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Pre-Match Markets</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>• Match Winner (1X2)</p>
                      <p>• Top Batsman/Bowler</p>
                      <p>• Total Runs Over/Under</p>
                      <p>• Toss Winner</p>
                      <p>• Man of the Match</p>
                      <p>• Highest Opening Partnership</p>
                      <p>• Method of First Dismissal</p>
                    </div>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Live Markets</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>• Next Over Runs</p>
                      <p>• Next Ball Outcome</p>
                      <p>• Current Partnership Runs</p>
                      <p>• Next Wicket Method</p>
                      <p>• Session Runs</p>
                      <p>• Fall of Next Wicket</p>
                      <p>• Match Odds (Live)</p>
                    </div>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="sportsbook" />
    </div>
  )
}
