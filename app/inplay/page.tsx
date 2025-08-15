import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Play, TrendingUp, Users } from "lucide-react"

export default function InplayPage() {
  const liveMatches = [
    {
      id: 1,
      sport: "Cricket",
      teams: { home: "India", away: "Australia" },
      score: { home: "245/6", away: "198/8" },
      status: "Live • Over 42.3",
      odds: { home: 1.85, away: 2.1, draw: 3.2 },
      viewers: "12.5K",
      time: "42:15",
    },
    {
      id: 2,
      sport: "Cricket",
      teams: { home: "England", away: "Pakistan" },
      score: { home: "156/4", away: "189/7" },
      status: "Live • Over 28.5",
      odds: { home: 2.05, away: 1.75, draw: 3.5 },
      viewers: "8.2K",
      time: "28:30",
    },
    {
      id: 3,
      sport: "Football",
      teams: { home: "Manchester United", away: "Liverpool" },
      score: { home: "1", away: "2" },
      status: "Live • 67:32",
      odds: { home: 2.8, away: 1.95, draw: 3.1 },
      viewers: "45.2K",
      time: "67:32",
    },
    {
      id: 4,
      sport: "Football",
      teams: { home: "Barcelona", away: "Real Madrid" },
      score: { home: "0", away: "1" },
      status: "Live • 23:15",
      odds: { home: 2.2, away: 2.05, draw: 2.9 },
      viewers: "78.9K",
      time: "23:15",
    },
    {
      id: 5,
      sport: "Tennis",
      teams: { home: "Djokovic", away: "Nadal" },
      score: { home: "6-4, 3-2", away: "4-6, 2-3" },
      status: "Live • Set 2",
      odds: { home: 1.65, away: 2.25 },
      viewers: "15.7K",
      time: "1:45:20",
    },
    {
      id: 6,
      sport: "Basketball",
      teams: { home: "Lakers", away: "Warriors" },
      score: { home: "89", away: "92" },
      status: "Live • Q3 8:45",
      odds: { home: 1.9, away: 1.85 },
      viewers: "22.1K",
      time: "Q3 8:45",
    },
  ]

  const popularMarkets = [
    { name: "Match Winner", count: 156 },
    { name: "Over/Under", count: 89 },
    { name: "Both Teams to Score", count: 67 },
    { name: "Handicap", count: 45 },
    { name: "Next Goal", count: 34 },
    { name: "Correct Score", count: 28 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-900 via-amber-800 to-amber-900">
      <Header />
      <div className="flex pt-16">
        <Sidebar />
        <main className="flex-1 p-3 md:p-6 pb-20 md:pb-6">
          <div className="mb-6 md:mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
              <h1 className="text-white text-2xl md:text-3xl font-bold flex items-center gap-3">
                <Play className="w-6 h-6 md:w-8 md:h-8 text-red-500" />
                Live In-Play Betting
              </h1>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-4">
                <Badge variant="secondary" className="bg-red-600 text-white text-xs md:text-sm">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  {liveMatches.length} Live Events
                </Badge>
                <Badge variant="secondary" className="bg-amber-600 text-white text-xs md:text-sm">
                  <Users className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                  182K+ Watching
                </Badge>
              </div>
            </div>
            <p className="text-amber-200 text-base md:text-lg">
              Bet on live sports events with real-time odds and instant updates
            </p>
          </div>

          <section className="mb-6 md:mb-8">
            <h2 className="text-white text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-amber-400" />
              Popular Markets
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
              {popularMarkets.map((market, index) => (
                <Card
                  key={index}
                  className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer"
                >
                  <div className="p-3 md:p-4 text-center">
                    <h3 className="text-white font-medium text-xs md:text-sm mb-1">{market.name}</h3>
                    <p className="text-amber-400 text-xs">{market.count} events</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-white text-lg md:text-xl font-bold mb-4 md:mb-6 flex items-center gap-2">
              <Clock className="w-4 h-4 md:w-5 md:h-5 text-red-500" />
              Live Matches
            </h2>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
              {liveMatches.map((match) => (
                <Card
                  key={match.id}
                  className="bg-black/40 border-amber-600/30 hover:bg-amber-600/10 transition-all duration-300"
                >
                  <div className="p-4 md:p-6">
                    {/* Match Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="bg-red-600 text-white text-xs">
                          <div className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse"></div>
                          LIVE
                        </Badge>
                        <span className="text-amber-400 text-sm font-medium">{match.sport}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-300 text-sm">
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {match.viewers}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {match.time}
                        </div>
                      </div>
                    </div>

                    {/* Teams and Scores */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-medium">{match.teams.home}</span>
                        <span className="text-amber-400 font-bold text-lg">{match.score.home}</span>
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-white font-medium">{match.teams.away}</span>
                        <span className="text-amber-400 font-bold text-lg">{match.score.away}</span>
                      </div>
                      <p className="text-amber-300 text-sm">{match.status}</p>
                    </div>

                    {/* Betting Odds */}
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium">
                          {match.teams.home} {match.odds.home}
                        </Button>
                        {match.odds.draw && (
                          <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium">
                            Draw {match.odds.draw}
                          </Button>
                        )}
                        <Button size="sm" className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium">
                          {match.teams.away} {match.odds.away}
                        </Button>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full border-amber-600/50 text-amber-400 hover:bg-amber-600/20 bg-transparent"
                      >
                        +{Math.floor(Math.random() * 50) + 20} More Markets
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section className="mt-6 md:mt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <Card className="bg-gradient-to-r from-green-900/20 to-green-800/20 border-green-600/30">
                <div className="p-6 text-center">
                  <h3 className="text-green-400 text-2xl font-bold mb-2">98.5%</h3>
                  <p className="text-white text-sm">Average Payout</p>
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border-blue-600/30">
                <div className="p-6 text-center">
                  <h3 className="text-blue-400 text-2xl font-bold mb-2">&lt;2s</h3>
                  <p className="text-white text-sm">Odds Update Speed</p>
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-purple-900/20 to-purple-800/20 border-purple-600/30">
                <div className="p-6 text-center">
                  <h3 className="text-purple-400 text-2xl font-bold mb-2">24/7</h3>
                  <p className="text-white text-sm">Live Support</p>
                </div>
              </Card>
            </div>
          </section>
        </main>
      </div>
      <BottomNavigation currentPage="inplay" />
    </div>
  )
}
