import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Clock, Users, Target, Star, TrendingUp } from "lucide-react"

export default function BasketballBettingPage() {
  const games = [
    {
      id: 1,
      team1: "Los Angeles Lakers",
      team2: "Boston Celtics",
      league: "NBA",
      time: "8:00 PM",
      status: "Live",
      odds: { team1: 1.9, team2: 1.9 },
      score: "89-92",
      quarter: "Q3 - 8:45",
    },
    {
      id: 2,
      team1: "Golden State Warriors",
      team2: "Miami Heat",
      league: "NBA",
      time: "10:30 PM",
      status: "Upcoming",
      odds: { team1: 1.7, team2: 2.2 },
      score: null,
      quarter: null,
    },
    {
      id: 3,
      team1: "Real Madrid",
      team2: "Barcelona",
      league: "EuroLeague",
      time: "7:00 PM",
      status: "Upcoming",
      odds: { team1: 2.1, team2: 1.8 },
      score: null,
      quarter: null,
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
              <h1 className="text-2xl lg:text-3xl font-bold text-white">BASKETBALL BETTING</h1>
            </div>

            {/* Featured Game */}
            <Card className="bg-gradient-to-r from-orange-600 to-red-600 border-0 p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Badge className="bg-red-600 text-white">LIVE</Badge>
                  <Badge className="bg-blue-600/20 text-blue-400">Q3 - 8:45</Badge>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">67.8K watching</span>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">LA Lakers</h3>
                  <p className="text-white/80">Western Conference</p>
                </div>
                <div className="text-center">
                  <p className="text-white/80 text-sm mb-2">NBA Regular Season</p>
                  <p className="text-4xl font-bold text-white mb-2">89 - 92</p>
                  <Button className="bg-white text-orange-600 hover:bg-gray-100">Watch Live & Bet</Button>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Boston Celtics</h3>
                  <p className="text-white/80">Eastern Conference</p>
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
                  value="leagues"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Leagues
                </TabsTrigger>
                <TabsTrigger
                  value="markets"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Markets
                </TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming" className="space-y-4">
                {games.map((game) => (
                  <Card key={game.id} className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="secondary" className="bg-orange-600/20 text-orange-400">
                            {game.league}
                          </Badge>
                          <div className="flex items-center gap-1 text-amber-400">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm">{game.time}</span>
                          </div>
                          {game.status === "Live" && (
                            <Badge className="bg-red-600 text-white">LIVE {game.quarter}</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-white font-semibold">{game.team1}</span>
                          {game.score ? (
                            <span className="text-amber-400 font-bold">{game.score}</span>
                          ) : (
                            <span className="text-amber-400">vs</span>
                          )}
                          <span className="text-white font-semibold">{game.team2}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                        >
                          {game.team1.split(" ").pop()} {game.odds.team1}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                        >
                          {game.team2.split(" ").pop()} {game.odds.team2}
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
                      <Badge className="bg-blue-600/20 text-blue-400">Q3 - 8:45</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-amber-400">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">67.8K watching</span>
                    </div>
                  </div>
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-white font-semibold">LA Lakers</span>
                        <span className="text-amber-400 font-bold text-xl">89 - 92</span>
                        <span className="text-white font-semibold">Boston Celtics</span>
                      </div>
                      <p className="text-amber-200 text-sm">NBA Regular Season</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                        Lakers 2.1
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                        Celtics 1.7
                      </Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="leagues" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Star className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">NBA</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      The premier professional basketball league in North America.
                    </p>
                    <Badge className="bg-orange-600/20 text-orange-400">82 Games</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Trophy className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">EuroLeague</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      Europe's premier basketball competition with top clubs.
                    </p>
                    <Badge className="bg-blue-600/20 text-blue-400">European</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Target className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">NCAA</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      College basketball featuring March Madness tournament.
                    </p>
                    <Badge className="bg-purple-600/20 text-purple-400">College</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <TrendingUp className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">WNBA</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      Women's National Basketball Association professional league.
                    </p>
                    <Badge className="bg-pink-600/20 text-pink-400">Women's</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">FIBA World Cup</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      International basketball championship for national teams.
                    </p>
                    <Badge className="bg-yellow-600/20 text-yellow-400">International</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">Olympics</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">Olympic basketball tournament held every four years.</p>
                    <Badge className="bg-red-600/20 text-red-400">Olympic</Badge>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="markets" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Game Markets</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>• Money Line (Match Winner)</p>
                      <p>• Point Spread</p>
                      <p>• Total Points Over/Under</p>
                      <p>• First Half Winner</p>
                      <p>• Player Points Over/Under</p>
                      <p>• Team Total Points</p>
                      <p>• Winning Margin</p>
                    </div>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Live Markets</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>• Next Quarter Winner</p>
                      <p>• Live Point Spread</p>
                      <p>• Total Points (Live)</p>
                      <p>• Next Team to Score</p>
                      <p>• Player to Score Next</p>
                      <p>• Quarter Total Points</p>
                      <p>• Live Money Line</p>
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
