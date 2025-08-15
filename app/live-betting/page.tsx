import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Clock, Users, TrendingUp, Eye, Zap, Radio } from "lucide-react"

export default function LiveBettingPage() {
  const liveEvents = [
    {
      id: 1,
      sport: "Football",
      team1: "Manchester City",
      team2: "Liverpool",
      score: "2-1",
      time: "78'",
      odds: { home: 1.4, draw: 4.2, away: 7.5 },
      viewers: "125K",
      progress: 78,
    },
    {
      id: 2,
      sport: "Basketball",
      team1: "Lakers",
      team2: "Celtics",
      score: "89-92",
      time: "Q3 8:45",
      odds: { home: 2.1, away: 1.7 },
      viewers: "67K",
      progress: 75,
    },
    {
      id: 3,
      sport: "Tennis",
      team1: "Djokovic",
      team2: "Nadal",
      score: "6-4, 3-2",
      time: "Set 2",
      odds: { player1: 1.6, player2: 2.3 },
      viewers: "89K",
      progress: 60,
    },
  ]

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
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center animate-pulse">
                <Radio className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">LIVE BETTING</h1>
              <Badge className="bg-red-600 text-white animate-pulse">LIVE</Badge>
            </div>

            {/* Live Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="bg-gradient-to-r from-red-600 to-pink-600 border-0 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Live Events</p>
                    <p className="text-2xl font-bold text-white">47</p>
                  </div>
                  <Play className="w-8 h-8 text-white/60" />
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Total Viewers</p>
                    <p className="text-2xl font-bold text-white">1.2M</p>
                  </div>
                  <Eye className="w-8 h-8 text-white/60" />
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-green-600 to-emerald-600 border-0 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Live Bets</p>
                    <p className="text-2xl font-bold text-white">8.5K</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-white/60" />
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-orange-600 to-red-600 border-0 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Sports</p>
                    <p className="text-2xl font-bold text-white">12</p>
                  </div>
                  <Zap className="w-8 h-8 text-white/60" />
                </div>
              </Card>
            </div>

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList className="grid w-full grid-cols-5 bg-amber-950/50 border border-amber-800">
                <TabsTrigger value="all" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  All Sports
                </TabsTrigger>
                <TabsTrigger
                  value="football"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Football
                </TabsTrigger>
                <TabsTrigger
                  value="basketball"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Basketball
                </TabsTrigger>
                <TabsTrigger value="tennis" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Tennis
                </TabsTrigger>
                <TabsTrigger
                  value="popular"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Popular
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {liveEvents.map((event) => (
                  <Card
                    key={event.id}
                    className="bg-amber-950/50 border-amber-800 p-6 hover:bg-amber-900/50 transition-colors"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <Badge className="bg-red-600 text-white animate-pulse">LIVE</Badge>
                          <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                            {event.sport}
                          </Badge>
                          <div className="flex items-center gap-1 text-amber-400">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm font-semibold">{event.time}</span>
                          </div>
                          <div className="flex items-center gap-1 text-green-400">
                            <Users className="w-4 h-4" />
                            <span className="text-sm">{event.viewers}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 mb-3">
                          <span className="text-white font-semibold">{event.team1}</span>
                          <span className="text-amber-400 font-bold text-xl">{event.score}</span>
                          <span className="text-white font-semibold">{event.team2}</span>
                        </div>

                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-amber-200 text-sm">Match Progress:</span>
                          <Progress value={event.progress} className="flex-1 max-w-32" />
                          <span className="text-amber-200 text-sm">{event.progress}%</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <div className="flex gap-2">
                          {event.sport === "Football" ? (
                            <>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white min-w-20">
                                1 {event.odds.home}
                              </Button>
                              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white min-w-20">
                                X {event.odds.draw}
                              </Button>
                              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white min-w-20">
                                2 {event.odds.away}
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white min-w-24">
                                {event.team1.split(" ")[0]} {event.odds.home || event.odds.player1}
                              </Button>
                              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white min-w-24">
                                {event.team2.split(" ")[0]} {event.odds.away || event.odds.player2}
                              </Button>
                            </>
                          )}
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Watch Live
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="football" className="space-y-4">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-red-600 text-white animate-pulse">LIVE</Badge>
                      <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                        Premier League
                      </Badge>
                      <div className="flex items-center gap-1 text-amber-400">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-semibold">78'</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-green-400">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">125K watching</span>
                    </div>
                  </div>

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-white font-semibold">Manchester City</span>
                        <span className="text-amber-400 font-bold text-2xl">2 - 1</span>
                        <span className="text-white font-semibold">Liverpool</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-amber-200 text-sm">Match Progress:</span>
                        <Progress value={78} className="flex-1 max-w-40" />
                        <span className="text-amber-200 text-sm">78%</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                        City 1.4
                      </Button>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        Draw 4.2
                      </Button>
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                        Liverpool 7.5
                      </Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="basketball" className="space-y-4">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="text-center py-8">
                    <Play className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Basketball Live Events</h3>
                    <p className="text-amber-200">Check back during game hours for live basketball betting</p>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="tennis" className="space-y-4">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="text-center py-8">
                    <Play className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Tennis Live Events</h3>
                    <p className="text-amber-200">Live tennis matches will appear here during tournament hours</p>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="popular" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Zap className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">Quick Bets</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      Fast-paced betting on live events with instant settlements.
                    </p>
                    <Badge className="bg-red-600/20 text-red-400">Live Only</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <TrendingUp className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">Cash Out</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">
                      Secure your winnings or minimize losses before events end.
                    </p>
                    <Badge className="bg-green-600/20 text-green-400">Available</Badge>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Eye className="w-6 h-6 text-amber-500" />
                      <h3 className="text-lg font-bold text-white">Live Streaming</h3>
                    </div>
                    <p className="text-amber-100 text-sm mb-4">Watch live events while placing bets in real-time.</p>
                    <Badge className="bg-blue-600/20 text-blue-400">HD Quality</Badge>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="inplay" />
    </div>
  )
}
