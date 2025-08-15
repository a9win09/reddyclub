import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Search, Filter, Star, Zap, Crown } from "lucide-react"

export default function SlotGamesPage() {
  const slotGames = [
    {
      id: 1,
      name: "Starburst",
      provider: "NetEnt",
      rtp: "96.1%",
      volatility: "Low",
      minBet: 1,
      maxBet: 1000,
      paylines: 10,
      category: "Classic",
      popular: true,
    },
    {
      id: 2,
      name: "Book of Dead",
      provider: "Play'n GO",
      rtp: "94.25%",
      volatility: "High",
      minBet: 1,
      maxBet: 5000,
      paylines: 10,
      category: "Adventure",
      popular: true,
    },
    {
      id: 3,
      name: "Gonzo's Quest",
      provider: "NetEnt",
      rtp: "95.97%",
      volatility: "Medium",
      minBet: 2,
      maxBet: 2500,
      paylines: 20,
      category: "Adventure",
      popular: false,
    },
    {
      id: 4,
      name: "Mega Moolah",
      provider: "Microgaming",
      rtp: "88.12%",
      volatility: "High",
      minBet: 2.5,
      maxBet: 625,
      paylines: 25,
      category: "Progressive",
      popular: true,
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
                <Zap className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">SLOT GAMES</h1>
              <Badge className="bg-purple-600 text-white">500+ Games</Badge>
            </div>

            {/* Search and Filters */}
            <Card className="bg-amber-950/50 border-amber-800 p-4 mb-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-amber-400" />
                    <Input
                      placeholder="Search slot games..."
                      className="pl-10 bg-amber-900/50 border-amber-700 text-white placeholder:text-amber-300"
                    />
                  </div>
                </div>
                <Select>
                  <SelectTrigger className="w-full lg:w-48 bg-amber-900/50 border-amber-700 text-white">
                    <SelectValue placeholder="Provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Providers</SelectItem>
                    <SelectItem value="netent">NetEnt</SelectItem>
                    <SelectItem value="playgo">Play'n GO</SelectItem>
                    <SelectItem value="microgaming">Microgaming</SelectItem>
                    <SelectItem value="pragmatic">Pragmatic Play</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-full lg:w-48 bg-amber-900/50 border-amber-700 text-white">
                    <SelectValue placeholder="Volatility" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Volatility</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-amber-600 hover:bg-amber-700 text-black">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </Card>

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList className="grid w-full grid-cols-5 bg-amber-950/50 border border-amber-800">
                <TabsTrigger value="all" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  All Slots
                </TabsTrigger>
                <TabsTrigger
                  value="popular"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Popular
                </TabsTrigger>
                <TabsTrigger
                  value="progressive"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Progressive
                </TabsTrigger>
                <TabsTrigger
                  value="classic"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Classic
                </TabsTrigger>
                <TabsTrigger value="new" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  New
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {slotGames.map((game) => (
                    <Card key={game.id} className="bg-amber-950/50 border-amber-800 overflow-hidden">
                      <div className="relative h-48 bg-gradient-to-br from-purple-600 to-pink-600">
                        {game.popular && (
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-yellow-600 text-black">
                              <Star className="w-3 h-3 mr-1" />
                              Popular
                            </Badge>
                          </div>
                        )}
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-lg font-bold text-white mb-1">{game.name}</h3>
                          <p className="text-white/80 text-sm">{game.provider}</p>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-center mb-3">
                          <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                            {game.category}
                          </Badge>
                          <Badge
                            className={
                              game.volatility === "Low"
                                ? "bg-green-600/20 text-green-400"
                                : game.volatility === "Medium"
                                  ? "bg-yellow-600/20 text-yellow-400"
                                  : "bg-red-600/20 text-red-400"
                            }
                          >
                            {game.volatility}
                          </Badge>
                        </div>
                        <div className="space-y-2 text-amber-200 text-sm mb-4">
                          <div className="flex justify-between">
                            <span>RTP:</span>
                            <span>{game.rtp}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Paylines:</span>
                            <span>{game.paylines}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Bet Range:</span>
                            <span>
                              ₹{game.minBet} - ₹{game.maxBet}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white">
                            <Play className="w-4 h-4 mr-2" />
                            Play
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                          >
                            Demo
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="popular" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {slotGames
                    .filter((game) => game.popular)
                    .map((game) => (
                      <Card key={game.id} className="bg-amber-950/50 border-amber-800 overflow-hidden">
                        <div className="relative h-48 bg-gradient-to-br from-yellow-600 to-orange-600">
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-yellow-600 text-black">
                              <Star className="w-3 h-3 mr-1" />
                              Popular
                            </Badge>
                          </div>
                          <div className="absolute bottom-4 left-4 right-4">
                            <h3 className="text-lg font-bold text-white mb-1">{game.name}</h3>
                            <p className="text-white/80 text-sm">{game.provider}</p>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex justify-between items-center mb-3">
                            <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                              {game.category}
                            </Badge>
                            <Badge className="bg-yellow-600/20 text-yellow-400">{game.volatility}</Badge>
                          </div>
                          <div className="space-y-2 text-amber-200 text-sm mb-4">
                            <div className="flex justify-between">
                              <span>RTP:</span>
                              <span>{game.rtp}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Paylines:</span>
                              <span>{game.paylines}</span>
                            </div>
                          </div>
                          <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-black">
                            <Play className="w-4 h-4 mr-2" />
                            Play Now
                          </Button>
                        </div>
                      </Card>
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="progressive" className="space-y-6">
                <Card className="bg-gradient-to-r from-yellow-600 to-orange-600 border-0 p-6 mb-6">
                  <div className="text-center">
                    <Crown className="w-12 h-12 text-black mx-auto mb-4" />
                    <h2 className="text-2xl lg:text-3xl font-bold text-black mb-2">Progressive Jackpots</h2>
                    <p className="text-black/80 mb-4">Life-changing jackpots that grow with every spin!</p>
                    <div className="text-4xl font-bold text-black">₹12,45,67,890</div>
                    <p className="text-black/80 text-sm">Current Mega Jackpot</p>
                  </div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-yellow-600 to-red-600">
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-yellow-600 text-black">
                          <Crown className="w-3 h-3 mr-1" />
                          Jackpot
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-lg font-bold text-white mb-1">Mega Moolah</h3>
                        <p className="text-white/80 text-sm">Microgaming</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="text-center mb-4">
                        <div className="text-2xl font-bold text-yellow-400">₹12,45,67,890</div>
                        <p className="text-amber-200 text-sm">Progressive Jackpot</p>
                      </div>
                      <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-black">
                        <Play className="w-4 h-4 mr-2" />
                        Play for Jackpot
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="classic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-blue-600 to-purple-600">
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-lg font-bold text-white mb-1">Classic Fruit</h3>
                        <p className="text-white/80 text-sm">Traditional</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                          Classic
                        </Badge>
                        <Badge className="bg-green-600/20 text-green-400">Low</Badge>
                      </div>
                      <div className="space-y-2 text-amber-200 text-sm mb-4">
                        <div className="flex justify-between">
                          <span>RTP:</span>
                          <span>96.5%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Paylines:</span>
                          <span>5</span>
                        </div>
                      </div>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Play Classic
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="new" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-green-600 to-teal-600">
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-green-600 text-white">NEW</Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-lg font-bold text-white mb-1">Dragon's Fortune</h3>
                        <p className="text-white/80 text-sm">Pragmatic Play</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-purple-600/20 text-purple-400">
                          Adventure
                        </Badge>
                        <Badge className="bg-yellow-600/20 text-yellow-400">Medium</Badge>
                      </div>
                      <div className="space-y-2 text-amber-200 text-sm mb-4">
                        <div className="flex justify-between">
                          <span>RTP:</span>
                          <span>96.8%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Paylines:</span>
                          <span>25</span>
                        </div>
                      </div>
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Try New Game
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
