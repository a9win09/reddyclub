import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Filter, Star, Clock, TrendingUp, Zap } from "lucide-react"

export default function NewGamesPage() {
  const newGames = [
    {
      id: 1,
      name: "Cosmic Fortune",
      provider: "NetEnt",
      image: "/cosmic-space-slot-game.png",
      category: "Slot",
      releaseDate: "2024-01-15",
      rating: 4.8,
      isHot: true,
      features: ["Free Spins", "Multipliers", "Bonus Round"],
    },
    {
      id: 2,
      name: "Dragon's Realm Live",
      provider: "Evolution",
      image: "/dragon-themed-live-casino.png",
      category: "Live Casino",
      releaseDate: "2024-01-10",
      rating: 4.9,
      isHot: true,
      features: ["Live Dealer", "HD Streaming", "Chat"],
    },
    {
      id: 3,
      name: "Neon Blackjack",
      provider: "Pragmatic Play",
      image: "/placeholder-myydm.png",
      category: "Table Game",
      releaseDate: "2024-01-08",
      rating: 4.7,
      isHot: false,
      features: ["Side Bets", "Perfect Pairs", "21+3"],
    },
    {
      id: 4,
      name: "Mega Jackpot Wheel",
      provider: "Red Tiger",
      image: "/jackpot-wheel.png",
      category: "Jackpot",
      releaseDate: "2024-01-05",
      rating: 4.6,
      isHot: true,
      features: ["Progressive Jackpot", "Bonus Wheel", "Multipliers"],
    },
    {
      id: 5,
      name: "Virtual Football Pro",
      provider: "Betradar",
      image: "/virtual-football-betting.png",
      category: "Virtual Sports",
      releaseDate: "2024-01-03",
      rating: 4.5,
      isHot: false,
      features: ["Real-time Results", "Live Commentary", "Statistics"],
    },
    {
      id: 6,
      name: "Crystal Mines",
      provider: "Hacksaw Gaming",
      image: "/crystal-mining-slot-game.png",
      category: "Slot",
      releaseDate: "2024-01-01",
      rating: 4.8,
      isHot: true,
      features: ["Cascading Reels", "Free Spins", "Wild Symbols"],
    },
  ]

  const categories = ["All", "Slots", "Live Casino", "Table Games", "Jackpot", "Virtual Sports"]

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-950 to-black">
      <Header />

      <div className="flex pt-16">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        <main className="flex-1 p-4 lg:p-6 pb-20 md:pb-6">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <h1 className="text-2xl lg:text-3xl font-bold text-white">NEW GAMES</h1>
                <Badge className="bg-red-600 text-white animate-pulse">Latest Releases</Badge>
              </div>
              <p className="text-amber-200 text-sm lg:text-base">
                Discover the newest and most exciting games added to our platform
              </p>
            </div>

            {/* Search and Filters */}
            <div className="mb-8 space-y-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400 w-4 h-4" />
                  <Input
                    placeholder="Search new games..."
                    className="pl-10 bg-amber-900/50 border-amber-700 text-white placeholder:text-amber-300"
                  />
                </div>
                <Button className="bg-amber-600 hover:bg-amber-700 text-black">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>

              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={category === "All" ? "default" : "outline"}
                    size="sm"
                    className={
                      category === "All"
                        ? "bg-amber-600 hover:bg-amber-700 text-black"
                        : "border-amber-700 text-amber-300 hover:bg-amber-600 hover:text-black bg-transparent"
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Games Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {newGames.map((game) => (
                <div
                  key={game.id}
                  className="bg-amber-950/50 rounded-lg overflow-hidden border border-amber-800 hover:border-amber-600 transition-all duration-300 group"
                >
                  <div className="relative">
                    <img
                      src={game.image || "/placeholder.svg"}
                      alt={game.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {game.isHot && (
                      <Badge className="absolute top-2 left-2 bg-red-600 text-white">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        HOT
                      </Badge>
                    )}
                    <Badge className="absolute top-2 right-2 bg-green-600 text-white">NEW</Badge>
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg text-white group-hover:text-amber-400 transition-colors">
                        {game.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-current" />
                        <span className="text-sm text-amber-300">{game.rating}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mb-3">
                      <span className="text-amber-300 text-sm">{game.provider}</span>
                      <Badge variant="secondary" className="bg-blue-600/20 text-blue-400 text-xs">
                        {game.category}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-4 h-4 text-amber-400" />
                      <span className="text-xs text-amber-300">
                        Released: {new Date(game.releaseDate).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {game.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-amber-800/30 text-amber-300">
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                        <Star className="w-4 h-4 mr-2" />
                        Play Now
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
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center">
              <Button className="bg-amber-600 hover:bg-amber-700 text-black">Load More Games</Button>
            </div>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="casino" />
    </div>
  )
}
