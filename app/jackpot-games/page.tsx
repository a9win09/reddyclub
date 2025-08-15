import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Crown, TrendingUp, Zap, DollarSign } from "lucide-react"

export default function JackpotGamesPage() {
  const jackpotGames = [
    {
      id: 1,
      name: "Mega Moolah",
      provider: "Microgaming",
      jackpot: "₹12,45,67,890",
      type: "Progressive",
      lastWin: "₹8,50,00,000",
      progress: 85,
      category: "Mega",
    },
    {
      id: 2,
      name: "Divine Fortune",
      provider: "NetEnt",
      jackpot: "₹5,67,89,123",
      type: "Progressive",
      lastWin: "₹3,20,00,000",
      progress: 65,
      category: "Major",
    },
    {
      id: 3,
      name: "Hall of Gods",
      provider: "NetEnt",
      jackpot: "₹8,90,12,345",
      type: "Progressive",
      lastWin: "₹6,75,00,000",
      progress: 75,
      category: "Mega",
    },
    {
      id: 4,
      name: "Arabian Nights",
      provider: "NetEnt",
      jackpot: "₹2,34,56,789",
      type: "Progressive",
      lastWin: "₹1,80,00,000",
      progress: 45,
      category: "Minor",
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
              <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                <Crown className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">JACKPOT GAMES</h1>
              <Badge className="bg-yellow-600 text-black animate-pulse">Life Changing</Badge>
            </div>

            {/* Jackpot Hero */}
            <Card className="bg-gradient-to-r from-yellow-600 to-orange-600 border-0 p-8 mb-8">
              <div className="text-center">
                <Crown className="w-16 h-16 text-black mx-auto mb-4" />
                <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">MEGA JACKPOT</h2>
                <div className="text-5xl lg:text-6xl font-bold text-black mb-4">₹12,45,67,890</div>
                <p className="text-black/80 mb-6">Current progressive jackpot - growing every second!</p>
                <div className="flex justify-center gap-4 text-black/80 text-sm">
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    <span>Growing Fast</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-4 h-4" />
                    <span>One Spin Wins</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    <span>Life Changing</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Jackpot Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="bg-gradient-to-r from-green-600 to-emerald-600 border-0 p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">₹12.4Cr</div>
                  <div className="text-white/80 text-sm">Mega Jackpot</div>
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">₹5.6Cr</div>
                  <div className="text-white/80 text-sm">Major Jackpot</div>
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-orange-600 to-red-600 border-0 p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">₹2.3Cr</div>
                  <div className="text-white/80 text-sm">Minor Jackpot</div>
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-purple-600 to-pink-600 border-0 p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">47</div>
                  <div className="text-white/80 text-sm">Winners Today</div>
                </div>
              </Card>
            </div>

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-amber-950/50 border border-amber-800">
                <TabsTrigger value="all" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  All Jackpots
                </TabsTrigger>
                <TabsTrigger value="mega" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Mega
                </TabsTrigger>
                <TabsTrigger value="major" className="data-[state=active]:bg-amber-600 data-[state=active]:text-black">
                  Major
                </TabsTrigger>
                <TabsTrigger
                  value="winners"
                  className="data-[state=active]:bg-amber-600 data-[state=active]:text-black"
                >
                  Recent Winners
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {jackpotGames.map((game) => (
                    <Card key={game.id} className="bg-white rounded-lg shadow-lg p-6">
                      <h2 className="text-xl font-bold mb-2">{game.name}</h2>
                      <p className="text-gray-600 mb-2">Provider: {game.provider}</p>
                      <p className="text-gray-600 mb-2">Jackpot: {game.jackpot}</p>
                      <p className="text-gray-600 mb-2">Type: {game.type}</p>
                      <p className="text-gray-600 mb-2">Last Win: {game.lastWin}</p>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${game.progress}%` }}></div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="mega" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {jackpotGames
                    .filter((game) => game.category === "Mega")
                    .map((game) => (
                      <Card key={game.id} className="bg-white rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-bold mb-2">{game.name}</h2>
                        <p className="text-gray-600 mb-2">Provider: {game.provider}</p>
                        <p className="text-gray-600 mb-2">Jackpot: {game.jackpot}</p>
                        <p className="text-gray-600 mb-2">Type: {game.type}</p>
                        <p className="text-gray-600 mb-2">Last Win: {game.lastWin}</p>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${game.progress}%` }}></div>
                        </div>
                      </Card>
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="major" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {jackpotGames
                    .filter((game) => game.category === "Major")
                    .map((game) => (
                      <Card key={game.id} className="bg-white rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-bold mb-2">{game.name}</h2>
                        <p className="text-gray-600 mb-2">Provider: {game.provider}</p>
                        <p className="text-gray-600 mb-2">Jackpot: {game.jackpot}</p>
                        <p className="text-gray-600 mb-2">Type: {game.type}</p>
                        <p className="text-gray-600 mb-2">Last Win: {game.lastWin}</p>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${game.progress}%` }}></div>
                        </div>
                      </Card>
                    ))}
                </div>
              </TabsContent>
              <TabsContent value="winners" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Placeholder for recent winners */}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
