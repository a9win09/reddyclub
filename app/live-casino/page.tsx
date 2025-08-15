import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Users, Eye, Mic, Video } from "lucide-react"

export default function LiveCasinoPage() {
  const liveGames = [
    {
      id: 1,
      name: "Live Blackjack",
      dealer: "Emma",
      players: 6,
      minBet: 10,
      maxBet: 5000,
      provider: "Evolution Gaming",
      status: "Available",
    },
    {
      id: 2,
      name: "Live Roulette",
      dealer: "James",
      players: 12,
      minBet: 5,
      maxBet: 10000,
      provider: "Pragmatic Play",
      status: "Available",
    },
    {
      id: 3,
      name: "Live Baccarat",
      dealer: "Sofia",
      players: 8,
      minBet: 25,
      maxBet: 25000,
      provider: "Evolution Gaming",
      status: "Available",
    },
    {
      id: 4,
      name: "Live Poker",
      dealer: "Michael",
      players: 4,
      minBet: 50,
      maxBet: 15000,
      provider: "NetEnt",
      status: "Full",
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
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <Video className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">LIVE CASINO</h1>
              <Badge className="bg-red-600 text-white animate-pulse">LIVE</Badge>
            </div>

            {/* Live Casino Features */}
            <Card className="bg-gradient-to-r from-red-600 to-pink-600 border-0 p-6 mb-8">
              <div className="text-center">
                <Video className="w-12 h-12 text-white mx-auto mb-4" />
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">Real Dealers, Real Action</h2>
                <p className="text-white/90 max-w-3xl mx-auto mb-4">
                  Experience the thrill of a real casino from home with our live dealers streaming in HD. Chat with
                  dealers and other players in real-time.
                </p>
                <div className="flex justify-center gap-4 text-white/80 text-sm">
                  <div className="flex items-center gap-1">
                    <Video className="w-4 h-4" />
                    <span>HD Streaming</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Mic className="w-4 h-4" />
                    <span>Live Chat</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>Real Dealers</span>
                  </div>
                </div>
              </div>
            </Card>

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList className="grid w-full grid-cols-5 bg-amber-950/50 border border-amber-800">
                <TabsTrigger value="all" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  All Games
                </TabsTrigger>
                <TabsTrigger
                  value="blackjack"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Blackjack
                </TabsTrigger>
                <TabsTrigger
                  value="roulette"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Roulette
                </TabsTrigger>
                <TabsTrigger
                  value="baccarat"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Baccarat
                </TabsTrigger>
                <TabsTrigger value="poker" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Poker
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {liveGames.map((game) => (
                    <Card key={game.id} className="bg-amber-950/50 border-amber-800 overflow-hidden">
                      <div className="relative h-48 bg-gradient-to-br from-red-600 to-purple-600">
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-red-600 text-white">LIVE</Badge>
                        </div>
                        <div className="absolute top-4 right-4">
                          <div className="flex items-center gap-1 text-white text-sm">
                            <Users className="w-4 h-4" />
                            <span>{game.players}</span>
                          </div>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-xl font-bold text-white mb-1">{game.name}</h3>
                          <p className="text-white/80 text-sm">Dealer: {game.dealer}</p>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-center mb-3">
                          <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                            {game.provider}
                          </Badge>
                          <Badge
                            className={
                              game.status === "Available"
                                ? "bg-green-600/20 text-green-400"
                                : "bg-red-600/20 text-red-400"
                            }
                          >
                            {game.status}
                          </Badge>
                        </div>
                        <div className="flex justify-between text-amber-200 text-sm mb-4">
                          <span>Min: ₹{game.minBet}</span>
                          <span>Max: ₹{game.maxBet}</span>
                        </div>
                        <Button
                          className="w-full bg-red-600 hover:bg-red-700 text-white"
                          disabled={game.status === "Full"}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          {game.status === "Full" ? "Table Full" : "Join Table"}
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="blackjack" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-green-600 to-emerald-600">
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-red-600 text-white">LIVE</Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <div className="flex items-center gap-1 text-white text-sm">
                          <Users className="w-4 h-4" />
                          <span>6</span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">Classic Blackjack</h3>
                        <p className="text-white/80 text-sm">Dealer: Emma</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                          Evolution Gaming
                        </Badge>
                        <Badge className="bg-green-600/20 text-green-400">Available</Badge>
                      </div>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Min: ₹10</span>
                        <span>Max: ₹5,000</span>
                      </div>
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Join Table
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="roulette" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-purple-600 to-pink-600">
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-red-600 text-white">LIVE</Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <div className="flex items-center gap-1 text-white text-sm">
                          <Users className="w-4 h-4" />
                          <span>12</span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">European Roulette</h3>
                        <p className="text-white/80 text-sm">Dealer: James</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                          Pragmatic Play
                        </Badge>
                        <Badge className="bg-green-600/20 text-green-400">Available</Badge>
                      </div>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Min: ₹5</span>
                        <span>Max: ₹10,000</span>
                      </div>
                      <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Join Table
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="baccarat" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-blue-600 to-cyan-600">
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-red-600 text-white">LIVE</Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <div className="flex items-center gap-1 text-white text-sm">
                          <Users className="w-4 h-4" />
                          <span>8</span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">Speed Baccarat</h3>
                        <p className="text-white/80 text-sm">Dealer: Sofia</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                          Evolution Gaming
                        </Badge>
                        <Badge className="bg-green-600/20 text-green-400">Available</Badge>
                      </div>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Min: ₹25</span>
                        <span>Max: ₹25,000</span>
                      </div>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Join Table
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="poker" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-orange-600 to-red-600">
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-red-600 text-white">LIVE</Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <div className="flex items-center gap-1 text-white text-sm">
                          <Users className="w-4 h-4" />
                          <span>4</span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">Texas Hold'em</h3>
                        <p className="text-white/80 text-sm">Dealer: Michael</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                          NetEnt
                        </Badge>
                        <Badge className="bg-red-600/20 text-red-400">Full</Badge>
                      </div>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Min: ₹50</span>
                        <span>Max: ₹15,000</span>
                      </div>
                      <Button className="w-full bg-gray-600 text-white" disabled>
                        <Eye className="w-4 h-4 mr-2" />
                        Table Full
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="casino" />
    </div>
  )
}
