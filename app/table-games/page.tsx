import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Spade, Circle, Triangle, Diamond } from "lucide-react"

export default function TableGamesPage() {
  const tableGames = [
    {
      id: 1,
      name: "European Roulette",
      type: "Roulette",
      provider: "NetEnt",
      rtp: "97.3%",
      minBet: 1,
      maxBet: 5000,
      description: "Classic European roulette with single zero",
    },
    {
      id: 2,
      name: "Blackjack Classic",
      type: "Blackjack",
      provider: "Play'n GO",
      rtp: "99.4%",
      minBet: 5,
      maxBet: 2500,
      description: "Traditional blackjack with perfect basic strategy",
    },
    {
      id: 3,
      name: "Baccarat Pro",
      type: "Baccarat",
      provider: "NetEnt",
      rtp: "98.94%",
      minBet: 10,
      maxBet: 10000,
      description: "Professional baccarat with side bets",
    },
    {
      id: 4,
      name: "Craps",
      type: "Dice",
      provider: "Microgaming",
      rtp: "98.6%",
      minBet: 2,
      maxBet: 1000,
      description: "Exciting dice game with multiple betting options",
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
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Circle className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">TABLE GAMES</h1>
              <Badge className="bg-green-600 text-white">Classic Casino</Badge>
            </div>

            {/* Table Games Info */}
            <Card className="bg-gradient-to-r from-green-600 to-emerald-600 border-0 p-6 mb-8">
              <div className="text-center">
                <Circle className="w-12 h-12 text-white mx-auto mb-4" />
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">Classic Table Games</h2>
                <p className="text-white/90 max-w-3xl mx-auto">
                  Experience the elegance and strategy of traditional casino table games. From roulette to blackjack,
                  test your skills against the house.
                </p>
              </div>
            </Card>

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList className="grid w-full grid-cols-5 bg-amber-950/50 border border-amber-800">
                <TabsTrigger value="all" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  All Games
                </TabsTrigger>
                <TabsTrigger
                  value="roulette"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Roulette
                </TabsTrigger>
                <TabsTrigger
                  value="blackjack"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Blackjack
                </TabsTrigger>
                <TabsTrigger
                  value="baccarat"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Baccarat
                </TabsTrigger>
                <TabsTrigger value="other" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Other
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tableGames.map((game) => (
                    <Card key={game.id} className="bg-amber-950/50 border-amber-800 overflow-hidden">
                      <div className="relative h-48 bg-gradient-to-br from-green-600 to-blue-600">
                        <div className="absolute top-4 right-4">
                          {game.type === "Roulette" && <Circle className="w-8 h-8 text-white" />}
                          {game.type === "Blackjack" && <Spade className="w-8 h-8 text-white" />}
                          {game.type === "Baccarat" && <Diamond className="w-8 h-8 text-white" />}
                          {game.type === "Dice" && <Triangle className="w-8 h-8 text-white" />}
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-xl font-bold text-white mb-1">{game.name}</h3>
                          <p className="text-white/80 text-sm">{game.provider}</p>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-center mb-3">
                          <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                            {game.type}
                          </Badge>
                          <Badge className="bg-green-600/20 text-green-400">RTP {game.rtp}</Badge>
                        </div>
                        <p className="text-amber-200 text-sm mb-4">{game.description}</p>
                        <div className="flex justify-between text-amber-200 text-sm mb-4">
                          <span>Min: ₹{game.minBet}</span>
                          <span>Max: ₹{game.maxBet}</span>
                        </div>
                        <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                          <Play className="w-4 h-4 mr-2" />
                          Play Game
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="roulette" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-red-600 to-black">
                      <div className="absolute top-4 right-4">
                        <Circle className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">European Roulette</h3>
                        <p className="text-white/80 text-sm">NetEnt</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-red-600/20 text-red-400">
                          Single Zero
                        </Badge>
                        <Badge className="bg-green-600/20 text-green-400">RTP 97.3%</Badge>
                      </div>
                      <p className="text-amber-200 text-sm mb-4">Classic European roulette with single zero</p>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Min: ₹1</span>
                        <span>Max: ₹5,000</span>
                      </div>
                      <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Spin the Wheel
                      </Button>
                    </div>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-blue-600 to-purple-600">
                      <div className="absolute top-4 right-4">
                        <Circle className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">American Roulette</h3>
                        <p className="text-white/80 text-sm">Microgaming</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                          Double Zero
                        </Badge>
                        <Badge className="bg-yellow-600/20 text-yellow-400">RTP 94.74%</Badge>
                      </div>
                      <p className="text-amber-200 text-sm mb-4">American style with 0 and 00</p>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Min: ₹2</span>
                        <span>Max: ₹3,000</span>
                      </div>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Play American
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="blackjack" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-black to-gray-800">
                      <div className="absolute top-4 right-4">
                        <Spade className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">Blackjack Classic</h3>
                        <p className="text-white/80 text-sm">Play'n GO</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-black/50 text-white">
                          Classic Rules
                        </Badge>
                        <Badge className="bg-green-600/20 text-green-400">RTP 99.4%</Badge>
                      </div>
                      <p className="text-amber-200 text-sm mb-4">Traditional blackjack with perfect basic strategy</p>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Min: ₹5</span>
                        <span>Max: ₹2,500</span>
                      </div>
                      <Button className="w-full bg-black hover:bg-gray-800 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Hit Me!
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="baccarat" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-purple-600 to-pink-600">
                      <div className="absolute top-4 right-4">
                        <Diamond className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">Baccarat Pro</h3>
                        <p className="text-white/80 text-sm">NetEnt</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-purple-600/20 text-purple-400">
                          Professional
                        </Badge>
                        <Badge className="bg-green-600/20 text-green-400">RTP 98.94%</Badge>
                      </div>
                      <p className="text-amber-200 text-sm mb-4">Professional baccarat with side bets</p>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Min: ₹10</span>
                        <span>Max: ₹10,000</span>
                      </div>
                      <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Banco or Punto
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="other" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-orange-600 to-red-600">
                      <div className="absolute top-4 right-4">
                        <Triangle className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">Craps</h3>
                        <p className="text-white/80 text-sm">Microgaming</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-orange-600/20 text-orange-400">
                          Dice Game
                        </Badge>
                        <Badge className="bg-green-600/20 text-green-400">RTP 98.6%</Badge>
                      </div>
                      <p className="text-amber-200 text-sm mb-4">Exciting dice game with multiple betting options</p>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Min: ₹2</span>
                        <span>Max: ₹1,000</span>
                      </div>
                      <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Roll Dice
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
