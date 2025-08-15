import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function MobileContent() {
  const sports = [
    { name: "Cricket", icon: "🏏", color: "bg-red-600", link: "/cricket-betting" },
    { name: "Football", icon: "⚽", color: "bg-black", link: "/football-betting" },
    { name: "Tennis", icon: "🎾", color: "bg-green-600", link: "/tennis-betting" },
    { name: "Kabaddi", icon: "🤼", color: "bg-blue-600", link: "/sportsbook" },
    { name: "Basketball", icon: "🏀", color: "bg-orange-600", link: "/basketball-betting" },
    { name: "Baseball", icon: "⚾", color: "bg-white", link: "/sportsbook" },
    { name: "GreyHound", icon: "🐕", color: "bg-gray-600", link: "/virtual-sports" },
    { name: "Horse Race", icon: "🐎", color: "bg-amber-700", link: "/virtual-sports" },
    { name: "Volleyball", icon: "🏐", color: "bg-blue-500", link: "/sportsbook" },
    { name: "Darts", icon: "🎯", color: "bg-red-500", link: "/sportsbook" },
    { name: "Futsal", icon: "⚽", color: "bg-black", link: "/sportsbook" },
    { name: "Table Tennis", icon: "🏓", color: "bg-red-600", link: "/sportsbook" },
    { name: "Binary", icon: "📊", color: "bg-purple-600", link: "/multi-markets" },
    { name: "Politics", icon: "🗳️", color: "bg-purple-700", link: "/sportsbook" },
    { name: "Ice Hockey", icon: "🏒", color: "bg-black", link: "/sportsbook" },
    { name: "MMA", icon: "🥊", color: "bg-black", link: "/sportsbook" },
    { name: "Rugby", icon: "🏉", color: "bg-red-600", link: "/sportsbook" },
    { name: "Multi Markets", icon: "📈", color: "bg-green-600", link: "/multi-markets" },
  ]

  const newLaunchGames = [
    { name: "Flip", image: "/casino-game.png?height=120&width=200&query=flip casino game gold coins", href: "/new-games" },
    { name: "Tweetie", image: "/casino-game.png?height=120&width=200&query=tweetie bird casino game", href: "/new-games" },
    { name: "Planets", image: "/casino-game.png?height=120&width=200&query=planets space casino game", href: "/new-games" },
    { name: "24/7", image: "/casino-game.png?height=120&width=200&query=24/7 green casino game", href: "/new-games" },
  ]

  const casinoGames = [
    { name: "Blackjack", image: "/abstract-geometric-shapes.png", href: "/table-games" },
    { name: "Roulette", image: "/abstract-geometric-shapes.png", href: "/table-games" },
    { name: "Slots", image: "/cosmic-space-slot-game.png", href: "/slot-games" },
    { name: "Poker", image: "/abstract-geometric-shapes.png", href: "/table-games" },
  ]

  return (
    <main className="pt-20 pb-20 px-4 bg-gradient-to-b from-amber-900 via-amber-800 to-amber-900 min-h-screen">
      {/* Hero Banners */}
      <div className="grid grid-cols-1 gap-4 mb-6">
        {/* Joining Bonus Banner */}
        <Card className="relative overflow-hidden bg-gradient-to-r from-red-900 via-red-800 to-red-900 border-red-600/30">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative p-4 text-white">
            <h2 className="text-xl font-bold mb-2">
              Get <span className="text-yellow-400">500%</span>
            </h2>
            <h3 className="text-lg font-bold mb-4">Joining Bonus</h3>
            <Button className="bg-white text-black hover:bg-gray-100 px-4 py-2 rounded-full font-medium text-sm">
              Deposit Now
            </Button>
          </div>
          <div className="absolute right-2 top-2 bottom-2 w-16 bg-gradient-to-b from-transparent to-black/20 rounded-lg">
            <img
              src="/woman-red-dress-cards.png"
              alt="Casino woman"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </Card>

        {/* Affiliate Program Banner */}
        <Card className="relative overflow-hidden bg-gradient-to-r from-teal-900 via-teal-800 to-teal-900 border-teal-600/30">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative p-4 text-white">
            <h2 className="text-lg font-bold mb-2">Join Our Affiliate</h2>
            <h3 className="text-lg font-bold mb-3">Program</h3>
            <div className="bg-teal-700/50 px-2 py-1 rounded-full text-xs mb-4 inline-block">
              💰 Earn daily commission
            </div>
            <Button className="bg-white text-black hover:bg-gray-100 px-4 py-2 rounded-full font-medium text-sm">
              Join Now
            </Button>
          </div>
          <div className="absolute right-2 top-2 bottom-2 w-16 bg-gradient-to-b from-transparent to-black/20 rounded-lg">
            <img
              src="/casino-dealers-table.png"
              alt="Casino dealers"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </Card>
      </div>

      {/* Quick Action Buttons */}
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

      {/* Sports Section */}
      <section className="mb-6">
        <h2 className="text-white text-xl font-bold mb-4 border-b border-amber-600/30 pb-2">Sports</h2>
        <div className="grid grid-cols-3 gap-3">
          {sports.map((sport, index) => (
            <Link key={index} href={sport.link}>
              <div className="text-center cursor-pointer">
                <div className={`${sport.color} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-2 hover:opacity-80 transition-opacity`}>
                  <span className="text-2xl">{sport.icon}</span>
                </div>
                <h3 className="text-white font-medium text-xs">{sport.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Casino Games Section */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white text-xl font-bold border-b border-amber-600/30 pb-2">Casino Games</h2>
          <Link href="/casino">
            <Button variant="ghost" size="sm" className="text-white hover:text-amber-400 p-2">
              View All
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {casinoGames.map((game, index) => (
            <Link key={index} href={game.href}>
              <Card className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer">
                <div className="p-3">
                  <img
                    src={game.image || "/placeholder.svg"}
                    alt={game.name}
                    className="w-full h-20 object-cover rounded mb-2"
                  />
                  <h3 className="text-white font-medium text-sm text-center">{game.name}</h3>
                </div>
              </Card>
            </Link>
          ))}
        </div>
        
        {/* Additional Casino Game Links */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link href="/live-casino">
            <Card className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer p-3">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-xl">🎥</span>
                </div>
                <h3 className="text-white font-medium text-xs">Live Casino</h3>
              </div>
            </Card>
          </Link>
          <Link href="/jackpot-games">
            <Card className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer p-3">
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-xl">🎰</span>
                </div>
                <h3 className="text-white font-medium text-xs">Jackpot Games</h3>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* New Launch Section */}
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
            <Link key={index} href={game.href}>
              <Card className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer">
                <div className="p-2">
                  <img
                    src={game.image || "/placeholder.svg"}
                    alt={game.name}
                    className="w-full h-16 object-cover rounded mb-2"
                  />
                  <h3 className="text-white font-medium text-xs text-center">{game.name}</h3>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Other Menu Section */}
      <section className="mb-6">
        <h2 className="text-white text-xl font-bold mb-4 border-b border-amber-600/30 pb-2">Other Menu</h2>
        <div className="space-y-3">
          <Link href="/promotions">
            <Card className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer">
              <div className="p-3 flex items-center space-x-3">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 3a1 1 0 00-1.447-.894L8.763 6H5a3 3 0 000 6h.28l1.771 5.316A1 1 0 008 18h1a1 1 0 001-1v-4.382l6.553 3.276A1 1 0 0018 15V3z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-white text-sm">Promotions</span>
              </div>
            </Card>
          </Link>

          <Link href="/my-transaction">
            <Card className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer">
              <div className="p-3 flex items-center space-x-3">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 002-2H4z" />
                    <path
                      fillRule="evenodd"
                      d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-white text-sm">My Transaction</span>
              </div>
            </Card>
          </Link>

          <Link href="/game-rules">
            <Card className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer">
              <div className="p-3 flex items-center space-x-3">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                  </svg>
                </div>
                <span className="text-white text-sm">Game Rules</span>
              </div>
            </Card>
          </Link>

          <Link href="/preferences">
            <Card className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer">
              <div className="p-3 flex items-center space-x-3">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372-.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-white text-sm">Preferences</span>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* Security & Logout Section */}
      <section className="mb-6">
        <h2 className="text-white text-xl font-bold mb-4 border-b border-amber-600/30 pb-2">Security & Logout</h2>
        <div className="space-y-3">
          <Link href="/terms">
            <Card className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer">
              <div className="p-3 flex items-center space-x-3">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="text-white text-sm">Terms & Policy</span>
              </div>
            </Card>
          </Link>

          <Card className="bg-gradient-to-r from-red-600 to-red-700 border-red-600/30">
            <div className="p-3">
              <button className="w-full bg-transparent text-white py-3 px-4 rounded-lg font-medium text-sm">
                Logout
              </button>
            </div>
          </Card>
        </div>
      </section>
    </main>
  )
}
