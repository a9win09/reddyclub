import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"

export default function CasinoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-900 via-amber-800 to-amber-900">
      <Header />
      <div className="flex pt-16">
        <Sidebar />
        <main className="flex-1 p-6 pb-20 md:pb-6">
          <h1 className="text-white text-3xl font-bold mb-6">Casino Games</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Blackjack", type: "Card Game" },
              { name: "Roulette", type: "Table Game" },
              { name: "Slots", type: "Slot Machine" },
              { name: "Poker", type: "Card Game" },
              { name: "Baccarat", type: "Card Game" },
              { name: "Craps", type: "Dice Game" },
              { name: "Wheel of Fortune", type: "Wheel Game" },
              { name: "Keno", type: "Lottery Game" },
            ].map((game, index) => (
              <div
                key={index}
                className="bg-black/40 border border-amber-600/30 rounded-lg p-6 hover:bg-amber-600/20 transition-colors cursor-pointer"
              >
                <img
                  src={`/abstract-geometric-shapes.png?height=120&width=200&query=${game.name} casino game table`}
                  alt={game.name}
                  className="w-full h-24 object-cover rounded mb-4"
                />
                <h3 className="text-white font-bold text-lg mb-2">{game.name}</h3>
                <p className="text-amber-400 text-sm">{game.type}</p>
                <button className="w-full mt-4 bg-amber-600 hover:bg-amber-700 text-black font-medium py-2 rounded transition-colors">
                  Play Now
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
      <BottomNavigation currentPage="casino" />
    </div>
  )
}
