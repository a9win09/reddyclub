import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Clock, Users, Target, Star, TrendingUp } from "lucide-react"

export default function TennisBettingPage() {
  const matches = [
    {
      id: 1,
      player1: "Novak Djokovic",
      player2: "Rafael Nadal",
      tournament: "French Open",
      round: "Final",
      time: "2:00 PM",
      status: "Live",
      odds: { player1: 1.8, player2: 2.1 },
      score: "6-4, 3-2",
      surface: "Clay",
    },
    {
      id: 2,
      player1: "Iga Swiatek",
      player2: "Aryna Sabalenka",
      tournament: "WTA Finals",
      round: "Semi-Final",
      time: "6:00 PM",
      status: "Upcoming",
      odds: { player1: 1.9, player2: 1.9 },
      score: null,
      surface: "Hard",
    },
    {
      id: 3,
      player1: "Carlos Alcaraz",
      player2: "Jannik Sinner",
      tournament: "ATP Masters",
      round: "Quarter-Final",
      time: "4:30 PM",
      status: "Upcoming",
      odds: { player1: 2.2, player2: 1.7 },
      score: null,
      surface: "Hard",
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
              <h1 className="text-2xl lg:text-3xl font-bold text-white">TENNIS BETTING</h1>
            </div>

            {/* Featured Match */}
            <Card className="bg-gradient-to-r from-purple-600 to-pink-600 border-0 p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Badge className="bg-red-600 text-white">LIVE</Badge>
                  <Badge className="bg-orange-600/20 text-orange-400">Clay Court</Badge>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">125.3K watching</span>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Novak Djokovic</h3>
                  <p className="text-white/80">Serbia • #1</p>
                </div>
                <div className="text-center">
                  <p className="text-white/80 text-sm mb-2">French Open Final</p>
                  <p className="text-xl font-bold text-white mb-2">6-4, 3-2</p>
                  <Button className="bg-white text-purple-600 hover:bg-gray-100">Watch Live & Bet</Button>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Rafael Nadal</h3>
                  <p className="text-white/80">Spain • #2</p>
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
                  value="tournaments"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Tournaments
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
                          <Badge variant="secondary" className="bg-purple-600/20 text-purple-400">
                            {match.tournament}
                          </Badge>
                          <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                            {match.round}
                          </Badge>
                          <Badge variant="secondary" className="bg-green-600/20 text-green-400">
                            {match.surface}
                          </Badge>
                          <div className="flex items-center gap-1 text-amber-400">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm">{match.time}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-white font-semibold">{match.player1}</span>
                          {match.score ? (
                            <span className="text-amber-400 font-bold">{match.score}</span>
                          ) : (
                            <span className="text-amber-400">vs</span>
                          )}
                          <span className="text-white font-semibold">{match.player2}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                        >
                          {match.player1.split(" ")[1]} {match.odds.player1}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                        >
                          {match.player2.split(" ")[1]} {match.odds.player2}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="live" className="space-y-4">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-red-600 text-white">LIVE</Badge>
                      <Badge className="bg-orange-600/20 text-orange-400">Set 2</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-amber-400">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">125.3K watching</span>
                    </div>
                  </div>
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-white font-semibold">Novak Djokovic</span>
                        <span className="text-amber-400 font-bold text-xl">6-4, 3-2</span>
                        <span className="text-white font-semibold">Rafael Nadal</span>
                      </div>
                      <p className="text-amber-200 text-sm">French Open Final • Clay Court</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                        Djokovic 1.6
                      </Button>
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                        Nadal 2.3
                      </Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="tournaments" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Star className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">Wimbledon</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      The most prestigious tennis tournament played on grass courts.
                    </p>
                    <Badge className="bg-green-600/20 text-green-400">Grass Court</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Trophy className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">French Open</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      The premier clay court tournament held annually in Paris.
                    </p>
                    <Badge className="bg-orange-600/20 text-orange-400">Clay Court</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Target className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">US Open</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      The final Grand Slam of the year played on hard courts.
                    </p>
                    <Badge className="bg-blue-600/20 text-blue-400">Hard Court</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <TrendingUp className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">Australian Open</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">The first Grand Slam of the year in Melbourne.</p>
                    <Badge className="bg-purple-600/20 text-purple-400">Hard Court</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">ATP Masters</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      Premier men's tennis tournaments below Grand Slam level.
                    </p>
                    <Badge className="bg-yellow-600/20 text-yellow-400">Masters</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">WTA Finals</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      Season-ending championship for the top 8 women players.
                    </p>
                    <Badge className="bg-pink-600/20 text-pink-400">WTA</Badge>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="markets" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Match Markets</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>• Match Winner</p>
                      <p>• Set Betting (Exact Score)</p>
                      <p>• Total Games Over/Under</p>
                      <p>• First Set Winner</p>
                      <p>• Games Handicap</p>
                      <p>• Set 1 Total Games</p>
                      <p>• Match to Go 3 Sets</p>
                    </div>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Live Markets</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>• Next Game Winner</p>
                      <p>• Current Set Winner</p>
                      <p>• Next Set Score</p>
                      <p>• Total Games (Live)</p>
                      <p>• Break of Serve</p>
                      <p>• Tiebreak in Set</p>
                      <p>• Match Winner (Live)</p>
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
