import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Gamepad2, Clock, Zap, Trophy, Users, Play, Timer } from "lucide-react"

export default function VirtualSportsPage() {
  const virtualGames = [
    {
      id: 1,
      sport: "Virtual Football",
      match: "Real Madrid vs Barcelona",
      nextRace: "2:45",
      odds: { home: 2.1, draw: 3.2, away: 2.8 },
      status: "Next Race",
      duration: "90 seconds",
    },
    {
      id: 2,
      sport: "Virtual Horse Racing",
      race: "Derby Stakes",
      nextRace: "1:30",
      horses: 8,
      status: "Starting Soon",
      duration: "2 minutes",
    },
    {
      id: 3,
      sport: "Virtual Basketball",
      match: "Lakers vs Warriors",
      nextRace: "3:15",
      odds: { home: 1.9, away: 1.9 },
      status: "Next Game",
      duration: "5 minutes",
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
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <Gamepad2 className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">VIRTUAL SPORTS</h1>
              <Badge className="bg-purple-600 text-white">24/7 Available</Badge>
            </div>

            {/* Virtual Sports Info */}
            <Card className="bg-gradient-to-r from-purple-600 to-pink-600 border-0 p-6 mb-8">
              <div className="text-center">
                <Gamepad2 className="w-12 h-12 text-white mx-auto mb-4" />
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">Virtual Sports Betting</h2>
                <p className="text-white/90 max-w-3xl mx-auto mb-4">
                  Experience the thrill of sports betting 24/7 with our virtual sports. Fast-paced action with events
                  every few minutes, powered by advanced simulation technology.
                </p>
                <div className="flex justify-center gap-4 text-white/80 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>24/7 Available</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-4 h-4" />
                    <span>Instant Results</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    <span>Fair Play</span>
                  </div>
                </div>
              </div>
            </Card>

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
                <TabsTrigger value="racing" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Horse Racing
                </TabsTrigger>
                <TabsTrigger
                  value="basketball"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Basketball
                </TabsTrigger>
                <TabsTrigger
                  value="results"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Results
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {virtualGames.map((game) => (
                  <Card key={game.id} className="bg-amber-950/50 border-amber-800 p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <Badge className="bg-purple-600 text-white">{game.status}</Badge>
                          <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                            {game.sport}
                          </Badge>
                          <div className="flex items-center gap-1 text-amber-400">
                            <Timer className="w-4 h-4" />
                            <span className="text-sm">Next in {game.nextRace}</span>
                          </div>
                          <div className="flex items-center gap-1 text-green-400">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm">{game.duration}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 mb-2">
                          <span className="text-white font-semibold">{game.match || game.race}</span>
                          {game.horses && <span className="text-amber-400">({game.horses} horses)</span>}
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        {game.odds && (
                          <div className="flex gap-2">
                            {game.sport === "Virtual Football" ? (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                                >
                                  1 {game.odds.home}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                                >
                                  X {game.odds.draw}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                                >
                                  2 {game.odds.away}
                                </Button>
                              </>
                            ) : game.odds.home ? (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                                >
                                  Home {game.odds.home}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                                >
                                  Away {game.odds.away}
                                </Button>
                              </>
                            ) : null}
                          </div>
                        )}
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                          <Play className="w-4 h-4 mr-2" />
                          View Markets
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="football" className="space-y-6">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-purple-600 text-white">Next Race</Badge>
                      <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                        Virtual Premier League
                      </Badge>
                      <div className="flex items-center gap-1 text-amber-400">
                        <Timer className="w-4 h-4" />
                        <span className="text-sm font-semibold">Next in 2:45</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-green-400">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">90 seconds</span>
                    </div>
                  </div>

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-white font-semibold">Real Madrid</span>
                        <span className="text-amber-400 font-bold text-xl">VS</span>
                        <span className="text-white font-semibold">Barcelona</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-amber-200 text-sm">Starting in:</span>
                        <Progress value={45} className="flex-1 max-w-40" />
                        <span className="text-amber-200 text-sm">2:45</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                        Real 2.1
                      </Button>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        Draw 3.2
                      </Button>
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                        Barca 2.8
                      </Button>
                    </div>
                  </div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Available Markets</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>• Match Result (1X2)</p>
                      <p>• Total Goals Over/Under</p>
                      <p>• Both Teams to Score</p>
                      <p>• Correct Score</p>
                      <p>• First Goal Scorer</p>
                      <p>• Half Time Result</p>
                    </div>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Game Features</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>• Realistic 3D graphics</p>
                      <p>• Advanced AI simulation</p>
                      <p>• Live commentary</p>
                      <p>• Instant results</p>
                      <p>• Fair random outcomes</p>
                      <p>• 24/7 availability</p>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="racing" className="space-y-6">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-purple-600 text-white">Starting Soon</Badge>
                      <Badge variant="secondary" className="bg-green-600/20 text-green-400">
                        Derby Stakes
                      </Badge>
                      <div className="flex items-center gap-1 text-amber-400">
                        <Timer className="w-4 h-4" />
                        <span className="text-sm font-semibold">Next in 1:30</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-green-400">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">8 horses</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                    {[
                      { name: "Thunder Bolt", odds: 3.2 },
                      { name: "Lightning", odds: 4.1 },
                      { name: "Storm Runner", odds: 2.8 },
                      { name: "Wind Chaser", odds: 5.5 },
                      { name: "Fire Spirit", odds: 6.2 },
                      { name: "Ice Breaker", odds: 7.1 },
                      { name: "Star Gazer", odds: 8.5 },
                      { name: "Moon Walker", odds: 9.2 },
                    ].map((horse, index) => (
                      <Button
                        key={index}
                        size="sm"
                        variant="outline"
                        className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent text-xs"
                      >
                        {horse.name} {horse.odds}
                      </Button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-amber-200 text-sm">Race starts in:</span>
                    <Progress value={70} className="flex-1 max-w-40" />
                    <span className="text-amber-200 text-sm">1:30</span>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="basketball" className="space-y-4">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <div className="text-center py-8">
                    <Gamepad2 className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Virtual Basketball</h3>
                    <p className="text-amber-200">Fast-paced virtual basketball games every 5 minutes</p>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="results" className="space-y-6">
                <Card className="bg-amber-950/50 border-amber-800 p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Recent Results</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-amber-900/30 rounded">
                      <div>
                        <p className="text-white font-semibold">Virtual Football</p>
                        <p className="text-amber-200 text-sm">Chelsea 2-1 Arsenal</p>
                      </div>
                      <div className="text-right">
                        <p className="text-amber-400 text-sm">15:30</p>
                        <Badge className="bg-green-600/20 text-green-400">Settled</Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-amber-900/30 rounded">
                      <div>
                        <p className="text-white font-semibold">Horse Racing</p>
                        <p className="text-amber-200 text-sm">Winner: Thunder Bolt</p>
                      </div>
                      <div className="text-right">
                        <p className="text-amber-400 text-sm">15:25</p>
                        <Badge className="bg-green-600/20 text-green-400">Settled</Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-amber-900/30 rounded">
                      <div>
                        <p className="text-white font-semibold">Virtual Basketball</p>
                        <p className="text-amber-200 text-sm">Lakers 98-95 Warriors</p>
                      </div>
                      <div className="text-right">
                        <p className="text-amber-400 text-sm">15:20</p>
                        <Badge className="bg-green-600/20 text-green-400">Settled</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="sportsbook" />
    </div>
  )
}
