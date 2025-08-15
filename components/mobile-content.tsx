import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function MobileContent() {
  const sportsIcons = [
    { name: "CRICKET", icon: "🏏" },
    { name: "FOOTBALL", icon: "⚽" },
    { name: "TENNIS", icon: "🎾" },
  ]

  const newLaunchGames = [
    { name: "Flip", image: "/casino-game.png?height=120&width=200&query=flip casino game gold coins" },
    { name: "Tweetie", image: "/casino-game.png?height=120&width=200&query=tweetie bird casino game" },
    { name: "Planets", image: "/casino-game.png?height=120&width=200&query=planets space casino game" },
    { name: "24/7", image: "/casino-game.png?height=120&width=200&query=24/7 green casino game" },
  ]

  return (
    <main className="pt-20 pb-20 px-4 bg-gradient-to-b from-amber-900 via-amber-800 to-amber-900 min-h-screen">
      <div className="mb-4">
        <Card className="bg-gradient-to-r from-amber-100 to-amber-200 border-amber-300">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-black font-medium">Check your Bonuses</span>
              <span className="text-lg">💰😍</span>
            </div>
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-2 rounded-lg">
              Claim Now
            </Button>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <Link href="/deposit">
          <Button className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg flex items-center justify-center space-x-2 w-full">
            <span className="text-xl">💰</span>
            <span>DEPOSIT</span>
          </Button>
        </Link>
        <Link href="/withdraw">
          <Button className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-lg flex items-center justify-center space-x-2 w-full">
            <span className="text-xl">💸</span>
            <span>WITHDRAW</span>
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <Card className="relative overflow-hidden bg-gradient-to-br from-red-900 to-red-800 border-red-600/30">
          <div className="p-4 text-white">
            <h3 className="font-bold text-sm mb-1">Get 500%</h3>
            <h4 className="font-bold text-sm mb-3">Joining Bonus</h4>
            <Button className="bg-white text-black hover:bg-gray-100 px-4 py-1 rounded-full text-xs font-medium">
              Deposit Now
            </Button>
          </div>
          <div className="absolute right-2 top-2 bottom-2 w-12">
            <img src="/woman-red-dress-cards.png" alt="Casino woman" className="w-full h-full object-cover rounded" />
          </div>
        </Card>

        <Card className="relative overflow-hidden bg-gradient-to-br from-teal-900 to-teal-800 border-teal-600/30">
          <div className="p-4 text-white">
            <h3 className="font-bold text-sm mb-1">Join Our Affiliate</h3>
            <h4 className="font-bold text-sm mb-1">Program</h4>
            <div className="bg-teal-700/50 px-2 py-1 rounded-full text-xs mb-2 inline-block">
              💰 Earn daily commission
            </div>
            <Button className="bg-white text-black hover:bg-gray-100 px-4 py-1 rounded-full text-xs font-medium">
              Join Now
            </Button>
          </div>
          <div className="absolute right-2 top-2 bottom-2 w-12">
            <img src="/casino-dealers-table.png" alt="Casino dealers" className="w-full h-full object-cover rounded" />
          </div>
        </Card>
      </div>

      <section className="mb-6">
        <h2 className="text-white text-xl font-bold mb-4 border-b border-amber-600/30 pb-2">Sports</h2>
        <div className="grid grid-cols-3 gap-4">
          {sportsIcons.map((sport, index) => (
            <div key={index} className="text-center">
              <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">{sport.icon}</span>
              </div>
              <h3 className="text-white font-medium text-sm">{sport.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-white text-xl font-bold mb-4 border-b border-amber-600/30 pb-2">Top Matches</h2>
        <Card className="bg-black/40 border-amber-600/30 mb-4">
          <div className="p-4">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-2xl">🏏</span>
              <span className="text-white font-bold">CRICKET</span>
              <div className="flex space-x-1 ml-auto">
                <span className="bg-gray-600 text-white px-2 py-1 rounded text-xs">MO</span>
                <span className="bg-gray-600 text-white px-2 py-1 rounded text-xs">BM</span>
                <span className="bg-gray-600 text-white px-2 py-1 rounded text-xs">F</span>
              </div>
              <span className="text-2xl">🎾</span>
              <span className="text-white font-bold">TENNIS</span>
            </div>

            <div className="flex justify-between items-center mb-3">
              <div>
                <div className="text-white font-medium">The Hundred</div>
                <div className="text-white font-medium">The Hundred</div>
                <div className="text-gray-400 text-sm">05 Aug 11:00 PM</div>
              </div>
              <div className="bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">LIVE</div>
              <div className="text-right">
                <div className="text-white font-medium">WTA Cincinnati</div>
                <div className="text-white font-medium">Iga Swiatek V</div>
                <div className="text-gray-400 text-sm">Today 08:30 PM</div>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {[1.21, 1.4, 1.7, 2.1, 2.5, 3.2].map((odd, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="bg-gray-700/50 border-gray-600 text-white hover:bg-amber-600/20 p-2 text-xs"
                >
                  <div className="text-center">
                    <div className="font-bold">{odd}</div>
                    <div className="text-xs text-gray-400">119K</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white text-xl font-bold border-b border-amber-600/30 pb-2">New Launch</h2>
          <div className="flex space-x-2">
            <Button variant="ghost" size="sm" className="text-white hover:text-amber-400 p-2">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:text-amber-400 p-2">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {newLaunchGames.map((game, index) => (
            <Card
              key={index}
              className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer"
            >
              <div className="p-2">
                <img
                  src={game.image || "/placeholder.svg"}
                  alt={game.name}
                  className="w-full h-16 object-cover rounded mb-2"
                />
                <h3 className="text-white font-medium text-xs text-center">{game.name}</h3>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </main>
  )
}
