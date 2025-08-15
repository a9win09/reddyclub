import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MessageCircle, Shield, ChevronLeft, ChevronRight } from "lucide-react"
import Footer from "./footer"

export default function MainContent() {
  const sportsIcons = [
    { name: "CRICKET", icon: "🏏" },
    { name: "FOOTBALL", icon: "⚽" },
    { name: "TENNIS", icon: "🎾" },
    { name: "KABADDI", icon: "🤼" },
    { name: "BASKETBALL", icon: "🏀" },
    { name: "BASEBALL", icon: "⚾" },
  ]

  const casinoProviders = [
    { name: "MAC88", image: "/elegant-dealer-casino.png" },
    { name: "MAC88 VIRTUAL", image: "/live-casino-dealer.png" },
    { name: "Evolution Gaming", image: "/generic-online-casino.png" },
    { name: "Smartsoft Gaming", image: "/golden-casino-dealer.png" },
    { name: "JILI", image: "/professional-casino-dealer.png" },
    { name: "BETSOFT", image: "/fun-casino-dealer.png" },
    { name: "Fun Game", image: "/modern-spribe-casino.png" },
    { name: "Spribe", image: "/placeholder-ccnku.png" },
    { name: "Turbo Games", image: "/live-casino-dealer.png" },
    { name: "Ezugi", image: "/glamorous-casino-dealer.png" },
    { name: "Sexy Gaming", image: "/elegant-dealer-casino.png" },
    { name: "GAMZIX", image: "/professional-casino-dealer.png" },
  ]

  return (
    <main className="flex-1 p-3 sm:p-4 md:p-6 pt-16 lg:pt-3 lg:ml-0">
      {/* Hero Banners */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
        {/* Joining Bonus Banner */}
        <Card className="relative overflow-hidden bg-gradient-to-r from-red-900 via-red-800 to-red-900 border-red-600/30">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative p-4 sm:p-6 md:p-8 text-white">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
              Get <span className="text-yellow-400">500%</span>
            </h2>
            <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-4 md:mb-6">Joining Bonus</h3>
            <Button className="bg-white text-black hover:bg-gray-100 px-3 sm:px-4 md:px-6 py-2 rounded-full font-medium text-xs sm:text-sm md:text-base touch-manipulation">
              Deposit Now
            </Button>
          </div>
          <div className="absolute right-2 sm:right-4 top-2 sm:top-4 bottom-2 sm:bottom-4 w-16 sm:w-20 md:w-28 lg:w-32 bg-gradient-to-b from-transparent to-black/20 rounded-lg">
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
          <div className="relative p-4 sm:p-6 md:p-8 text-white">
            <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2">Join Our Affiliate</h2>
            <h3 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-bold mb-3 md:mb-4">Program</h3>
            <div className="bg-teal-700/50 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm mb-4 md:mb-6 inline-block">
              💰 Earn daily commission
            </div>
            <Button className="bg-white text-black hover:bg-gray-100 px-3 sm:px-4 md:px-6 py-2 rounded-full font-medium text-xs sm:text-sm md:text-base touch-manipulation">
              Join Now
            </Button>
          </div>
          <div className="absolute right-2 sm:right-4 top-2 sm:top-4 bottom-2 sm:bottom-4 w-16 sm:w-20 md:w-28 lg:w-32 bg-gradient-to-b from-transparent to-black/20 rounded-lg">
            <img
              src="/casino-dealers-table.png"
              alt="Casino dealers"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </Card>
      </div>

      {/* Sports Section */}
      <section className="mb-6 md:mb-8">
        <h2 className="text-white text-lg sm:text-xl md:text-2xl font-bold mb-4 md:mb-6 border-b border-amber-600/30 pb-2">
          Sports
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
          {sportsIcons.map((sport, index) => (
            <Card
              key={index}
              className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer touch-manipulation"
            >
              <div className="p-2 sm:p-3 md:p-4 lg:p-6 text-center">
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-1 sm:mb-2 md:mb-3">{sport.icon}</div>
                <h3 className="text-white font-medium text-xs sm:text-sm">{sport.name}</h3>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* New Launch Section */}
      <section className="mb-6 md:mb-8">
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h2 className="text-white text-lg sm:text-xl md:text-2xl font-bold border-b border-amber-600/30 pb-2">
            New Launch
          </h2>
          <div className="flex space-x-1 md:space-x-2">
            <Button variant="ghost" size="sm" className="text-white hover:text-amber-400 p-2 touch-manipulation">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:text-amber-400 p-2 touch-manipulation">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {[1, 2, 3, 4].map((item) => (
            <Card
              key={item}
              className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer touch-manipulation"
            >
              <div className="p-2 sm:p-3 md:p-4">
                <img
                  src={`/casino-game.png?height=120&width=200&query=casino game ${item} slot machine`}
                  alt={`New game ${item}`}
                  className="w-full h-12 sm:h-16 md:h-20 lg:h-24 object-cover rounded mb-2 md:mb-3"
                />
                <h3 className="text-white font-medium text-xs sm:text-sm">New Game {item}</h3>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Trending Games Section */}
      <section className="mb-6 md:mb-8">
        <h2 className="text-white text-lg sm:text-xl md:text-2xl font-bold mb-4 md:mb-6 border-b border-amber-600/30 pb-2">
          Trending Games
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {[1, 2, 3, 4].map((item) => (
            <Card
              key={item}
              className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer touch-manipulation"
            >
              <div className="p-2 sm:p-3 md:p-4">
                <img
                  src={`/trending-casino-game.png?height=120&width=200&query=trending casino game ${item} poker cards`}
                  alt={`Trending game ${item}`}
                  className="w-full h-12 sm:h-16 md:h-20 lg:h-24 object-cover rounded mb-2 md:mb-3"
                />
                <h3 className="text-white font-medium text-xs sm:text-sm">Trending Game {item}</h3>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Recommended Games Section */}
      <section className="mb-6 md:mb-8">
        <h2 className="text-white text-lg sm:text-xl md:text-2xl font-bold mb-4 md:mb-6 border-b border-amber-600/30 pb-2">
          Recommended Games
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {[1, 2, 3, 4].map((item) => (
            <Card
              key={item}
              className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer touch-manipulation"
            >
              <div className="p-2 sm:p-3 md:p-4">
                <img
                  src={`/recommended-casino-game.png?height=120&width=200&query=recommended casino game ${item} roulette wheel`}
                  alt={`Recommended game ${item}`}
                  className="w-full h-12 sm:h-16 md:h-20 lg:h-24 object-cover rounded mb-2 md:mb-3"
                />
                <h3 className="text-white font-medium text-xs sm:text-sm">Recommended Game {item}</h3>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Casino Lobby Section */}
      <section className="mb-6 md:mb-8">
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h2 className="text-white text-lg sm:text-xl md:text-2xl font-bold border-b border-amber-600/30 pb-2">
            Casino Lobby
          </h2>
          <div className="flex space-x-1 md:space-x-2">
            <Button variant="ghost" size="sm" className="text-white hover:text-amber-400 p-2 touch-manipulation">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:text-amber-400 p-2 touch-manipulation">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
          {casinoProviders.map((provider, index) => (
            <Card
              key={index}
              className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-all duration-300 cursor-pointer group overflow-hidden touch-manipulation"
            >
              <div className="relative">
                <img
                  src={provider.image || "/placeholder.svg"}
                  alt={provider.name}
                  className="w-full h-20 sm:h-24 md:h-28 lg:h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-1 md:bottom-2 left-1 md:left-2 right-1 md:right-2">
                  <h3 className="text-white font-bold text-xs text-center">{provider.name}</h3>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Support Section */}
      <section className="mb-6 md:mb-8">
        <Card className="bg-gradient-to-r from-amber-900/20 to-amber-800/20 border-amber-600/30">
          <div className="p-4 md:p-6 text-center">
            <h3 className="text-white text-sm sm:text-base md:text-lg font-bold mb-2">
              Need help? Our 24/7 support team is here for you anytime!
            </h3>
            <Button className="bg-green-600 hover:bg-green-700 text-white px-4 md:px-6 py-2 rounded-full font-medium inline-flex items-center gap-2 text-sm md:text-base touch-manipulation">
              <MessageCircle className="w-4 h-4" />
              Contact Support
            </Button>
          </div>
        </Card>
      </section>

      {/* Security Section */}
      <section className="mb-6 md:mb-8">
        <Card className="bg-black/40 border-green-600/30">
          <div className="p-4 md:p-6 flex flex-col sm:flex-row items-center gap-3 md:gap-4">
            <div className="bg-green-600 p-2 md:p-3 rounded-full flex-shrink-0">
              <Shield className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-white text-sm sm:text-base md:text-lg font-bold mb-1">100% Safe</h3>
              <p className="text-gray-300 text-xs md:text-sm">
                Your data is safe with encrypted protection. Enjoy a secure and private connection.
              </p>
            </div>
          </div>
        </Card>
      </section>

      <Footer />
    </main>
  )
}
