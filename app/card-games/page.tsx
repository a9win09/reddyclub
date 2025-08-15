import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Spade, Heart, Diamond, Club } from "lucide-react"

export default function CardGamesPage() {
  const cardGames = [
    {
      id: 1,
      name: "Texas Hold'em Poker",
      type: "Poker",
      provider: "NetEnt",
      players: "1-6",
      difficulty: "Advanced",
      description: "The most popular poker variant worldwide",
    },
    {
      id: 2,
      name: "Caribbean Stud Poker",
      type: "Poker",
      provider: "Microgaming",
      players: "1",
      difficulty: "Intermediate",
      description: "Five-card stud poker against the dealer",
    },
    {
      id: 3,
      name: "Three Card Poker",
      type: "Poker",
      provider: "Play'n GO",
      players: "1",
      difficulty: "Beginner",
      description: "Fast-paced poker with three cards",
    },
    {
      id: 4,
      name: "Pai Gow Poker",
      type: "Poker",
      provider: "Evolution Gaming",
      players: "1-7",
      difficulty: "Intermediate",
      description: "Ancient Chinese game with poker elements",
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
                <Spade className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">CARD GAMES</h1>
              <Badge className="bg-red-600 text-white">Skill & Strategy</Badge>
            </div>

            {/* Card Games Info */}
            <Card className="bg-gradient-to-r from-red-600 to-black border-0 p-6 mb-8">
              <div className="text-center">
                <div className="flex justify-center gap-2 mb-4">
                  <Spade className="w-8 h-8 text-white" />
                  <Heart className="w-8 h-8 text-red-400" />
                  <Diamond className="w-8 h-8 text-red-400" />
                  <Club className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">Master the Cards</h2>
                <p className="text-white/90 max-w-3xl mx-auto">
                  Test your skills and strategy with our collection of classic card games. From poker to blackjack,
                  every hand is a new challenge.
                </p>
              </div>
            </Card>

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-amber-950/50 border border-amber-800">
                <TabsTrigger value="all" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  All Cards
                </TabsTrigger>
                <TabsTrigger value="poker" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Poker
                </TabsTrigger>
                <TabsTrigger
                  value="blackjack"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Blackjack
                </TabsTrigger>
                <TabsTrigger value="other" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Other
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cardGames.map((game) => (
                    <Card key={game.id} className="bg-amber-950/50 border-amber-800 overflow-hidden">
                      <div className="relative h-48 bg-gradient-to-br from-red-600 to-black">
                        <div className="absolute top-4 right-4 flex gap-1">
                          <Spade className="w-6 h-6 text-white" />
                          <Heart className="w-6 h-6 text-red-400" />
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-xl font-bold text-white mb-1">{game.name}</h3>
                          <p className="text-white/80 text-sm">{game.provider}</p>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-center mb-3">
                          <Badge variant="secondary" className="bg-red-600/20 text-red-400">
                            {game.type}
                          </Badge>
                          <Badge
                            className={
                              game.difficulty === "Beginner"
                                ? "bg-green-600/20 text-green-400"
                                : game.difficulty === "Intermediate"
                                  ? "bg-yellow-600/20 text-yellow-400"
                                  : "bg-red-600/20 text-red-400"
                            }
                          >
                            {game.difficulty}
                          </Badge>
                        </div>
                        <p className="text-amber-200 text-sm mb-4">{game.description}</p>
                        <div className="flex justify-between text-amber-200 text-sm mb-4">
                          <span>Players: {game.players}</span>
                          <span>Skill Based</span>
                        </div>
                        <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                          <Play className="w-4 h-4 mr-2" />
                          Play Cards
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="poker" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-green-600 to-black">
                      <div className="absolute top-4 right-4 flex gap-1">
                        <Spade className="w-6 h-6 text-white" />
                        <Club className="w-6 h-6 text-white" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">Texas Hold'em</h3>
                        <p className="text-white/80 text-sm">NetEnt</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-green-600/20 text-green-400">
                          Tournament
                        </Badge>
                        <Badge className="bg-red-600/20 text-red-400">Advanced</Badge>
                      </div>
                      <p className="text-amber-200 text-sm mb-4">The most popular poker variant worldwide</p>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Players: 1-6</span>
                        <span>High Stakes</span>
                      </div>
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Join Table
                      </Button>
                    </div>
                  </Card>

                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-blue-600 to-purple-600">
                      <div className="absolute top-4 right-4 flex gap-1">
                        <Diamond className="w-6 h-6 text-red-400" />
                        <Heart className="w-6 h-6 text-red-400" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">Three Card Poker</h3>
                        <p className="text-white/80 text-sm">Play'n GO</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">
                          Quick Play
                        </Badge>
                        <Badge className="bg-green-600/20 text-green-400">Beginner</Badge>
                      </div>
                      <p className="text-amber-200 text-sm mb-4">Fast-paced poker with three cards</p>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>Players: 1</span>
                        <span>Easy Rules</span>
                      </div>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Quick Game
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="blackjack" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-black to-gray-800">
                      <div className="absolute top-4 right-4 flex gap-1">
                        <Spade className="w-6 h-6 text-white" />
                        <Club className="w-6 h-6 text-white" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">Classic Blackjack</h3>
                        <p className="text-white/80 text-sm">Traditional Rules</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-black/50 text-white">
                          Classic
                        </Badge>
                        <Badge className="bg-yellow-600/20 text-yellow-400">Intermediate</Badge>
                      </div>
                      <p className="text-amber-200 text-sm mb-4">Beat the dealer with 21 or closest</p>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>RTP: 99.4%</span>
                        <span>Strategy Game</span>
                      </div>
                      <Button className="w-full bg-black hover:bg-gray-800 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Hit or Stand
                      </Button>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="other" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-amber-950/50 border-amber-800 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-purple-600 to-pink-600">
                      <div className="absolute top-4 right-4 flex gap-1">
                        <Diamond className="w-6 h-6 text-red-400" />
                        <Heart className="w-6 h-6 text-red-400" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">Baccarat</h3>
                        <p className="text-white/80 text-sm">High Roller Favorite</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary" className="bg-purple-600/20 text-purple-400">
                          Premium
                        </Badge>
                        <Badge className="bg-green-600/20 text-green-400">Beginner</Badge>
                      </div>
                      <p className="text-amber-200 text-sm mb-4">Elegant card game favored by high rollers</p>
                      <div className="flex justify-between text-amber-200 text-sm mb-4">
                        <span>RTP: 98.94%</span>
                        <span>Luck Based</span>
                      </div>
                      <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Banco or Punto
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
