import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Search, Star, TrendingUp, Trophy, Clock } from "lucide-react"

export default function SportsbookPage() {
  const upcomingMatches = [
    {
      id: 1,
      sport: "Cricket",
      league: "IPL 2024",
      teams: { home: "Mumbai Indians", away: "Chennai Super Kings" },
      date: "Today",
      time: "19:30",
      odds: { home: 1.85, draw: 3.2, away: 2.1 },
      popular: true,
      markets: 45,
    },
    {
      id: 2,
      sport: "Football",
      league: "Premier League",
      teams: { home: "Arsenal", away: "Manchester City" },
      date: "Tomorrow",
      time: "17:30",
      odds: { home: 2.8, draw: 3.1, away: 1.95 },
      popular: true,
      markets: 67,
    },
    {
      id: 3,
      sport: "Cricket",
      league: "World Cup",
      teams: { home: "India", away: "Australia" },
      date: "Mar 16",
      time: "14:30",
      odds: { home: 1.75, draw: 3.5, away: 2.25 },
      popular: false,
      markets: 52,
    },
    {
      id: 4,
      sport: "Football",
      league: "La Liga",
      teams: { home: "Barcelona", away: "Real Madrid" },
      date: "Mar 17",
      time: "21:00",
      odds: { home: 2.2, draw: 2.9, away: 2.05 },
      popular: true,
      markets: 78,
    },
    {
      id: 5,
      sport: "Tennis",
      league: "ATP Masters",
      teams: { home: "Djokovic", away: "Nadal" },
      date: "Mar 18",
      time: "15:00",
      odds: { home: 1.65, away: 2.25 },
      popular: false,
      markets: 23,
    },
    {
      id: 6,
      sport: "Basketball",
      league: "NBA",
      teams: { home: "Lakers", away: "Warriors" },
      date: "Mar 19",
      time: "03:30",
      odds: { home: 1.9, away: 1.85 },
      popular: false,
      markets: 34,
    },
  ]

  const popularBets = [
    { name: "Over/Under Goals", count: 156, icon: "⚽" },
    { name: "Both Teams Score", count: 89, icon: "🥅" },
    { name: "Correct Score", count: 67, icon: "📊" },
    { name: "First Goal Scorer", count: 45, icon: "🎯" },
    { name: "Half Time Result", count: 34, icon: "⏱️" },
    { name: "Asian Handicap", count: 28, icon: "⚖️" },
  ]

  const featuredLeagues = [
    { name: "Premier League", matches: 12, icon: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
    { name: "IPL 2024", matches: 8, icon: "🏏" },
    { name: "Champions League", matches: 6, icon: "🏆" },
    { name: "La Liga", matches: 10, icon: "🇪🇸" },
    { name: "NBA", matches: 15, icon: "🏀" },
    { name: "ATP Tour", matches: 4, icon: "🎾" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-900 via-amber-800 to-amber-900">
      <Header />
      <div className="flex pt-16">
        <Sidebar />
        <main className="flex-1 p-3 md:p-6 pb-24 md:pb-6 min-h-screen">
          {/* Header Section */}
          <div className="mb-4 md:mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-3 md:gap-4">
              <h1 className="text-white text-xl md:text-3xl font-bold flex items-center gap-2 md:gap-3">
                <Trophy className="w-5 h-5 md:w-8 md:h-8 text-amber-400" />
                Sportsbook
              </h1>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 md:gap-4">
                <Badge variant="secondary" className="bg-green-600 text-white text-xs">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {upcomingMatches.length} Events Today
                </Badge>
                <div className="relative w-full sm:w-auto">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search matches..."
                    className="pl-10 bg-black/40 border-amber-600/30 text-white placeholder-gray-400 w-full sm:w-64 h-9"
                  />
                </div>
              </div>
            </div>
            <p className="text-amber-200 text-sm md:text-lg">
              Bet on your favorite sports with competitive odds and extensive markets
            </p>
          </div>

          {/* Featured Leagues */}
          <section className="mb-4 md:mb-8">
            <h2 className="text-white text-base md:text-xl font-bold mb-3 md:mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 md:w-5 md:h-5 text-amber-400" />
              Featured Leagues
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
              {featuredLeagues.map((league, index) => (
                <Card
                  key={index}
                  className="bg-black/40 border-amber-600/30 hover:bg-amber-600/20 transition-colors cursor-pointer"
                >
                  <div className="p-2 md:p-4 text-center">
                    <div className="text-lg md:text-2xl mb-1 md:mb-2">{league.icon}</div>
                    <h3 className="text-white font-medium text-xs md:text-sm mb-1">{league.name}</h3>
                    <p className="text-amber-400 text-xs">{league.matches} matches</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 md:gap-6">
            {/* Main Content */}
            <div className="xl:col-span-3">
              <Tabs defaultValue="upcoming" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-black/40 border border-amber-600/30 mb-3 md:mb-6 h-9 md:h-10">
                  <TabsTrigger
                    value="upcoming"
                    className="data-[state=active]:bg-amber-600 data-[state=active]:text-white text-xs md:text-sm"
                  >
                    Upcoming
                  </TabsTrigger>
                  <TabsTrigger
                    value="today"
                    className="data-[state=active]:bg-amber-600 data-[state=active]:text-white text-xs md:text-sm"
                  >
                    Today
                  </TabsTrigger>
                  <TabsTrigger
                    value="live"
                    className="data-[state=active]:bg-amber-600 data-[state=active]:text-white text-xs md:text-sm"
                  >
                    Live
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="upcoming" className="mt-3 md:mt-6">
                  <div className="space-y-3 md:space-y-4">
                    {upcomingMatches.map((match) => (
                      <Card
                        key={match.id}
                        className="bg-black/40 border-amber-600/30 hover:bg-amber-600/10 transition-all duration-300"
                      >
                        <div className="p-3 md:p-6">
                          {/* Match Header */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 md:mb-4 gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="secondary" className="bg-blue-600 text-white text-xs">
                                {match.sport}
                              </Badge>
                              <span className="text-amber-400 text-xs md:text-sm font-medium">{match.league}</span>
                              {match.popular && (
                                <Badge variant="secondary" className="bg-red-600 text-white text-xs">
                                  <Star className="w-3 h-3 mr-1" />
                                  Popular
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 md:gap-3 text-gray-300 text-xs md:text-sm">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {match.date}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {match.time}
                              </div>
                            </div>
                          </div>

                          {/* Teams */}
                          <div className="mb-3 md:mb-4">
                            <div className="text-white font-medium text-sm md:text-lg mb-1 md:mb-2">
                              {match.teams.home}
                            </div>
                            <div className="text-white font-medium text-sm md:text-lg mb-2 md:mb-3">
                              {match.teams.away}
                            </div>
                          </div>

                          {/* Betting Odds - Mobile Responsive */}
                          <div className="space-y-2 md:space-y-3">
                            <div className="flex gap-1 md:gap-2">
                              <Button
                                size="sm"
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs md:text-sm h-8 md:h-9 px-2 md:px-4"
                              >
                                <span className="truncate">{match.teams.home}</span>
                                <span className="ml-1 font-bold">{match.odds.home}</span>
                              </Button>
                              {match.odds.draw && (
                                <Button
                                  size="sm"
                                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium text-xs md:text-sm h-8 md:h-9 px-2 md:px-4"
                                >
                                  <span className="truncate">Draw</span>
                                  <span className="ml-1 font-bold">{match.odds.draw}</span>
                                </Button>
                              )}
                              <Button
                                size="sm"
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium text-xs md:text-sm h-8 md:h-9 px-2 md:px-4"
                              >
                                <span className="truncate">{match.teams.away}</span>
                                <span className="ml-1 font-bold">{match.odds.away}</span>
                              </Button>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full border-amber-600/50 text-amber-400 hover:bg-amber-600/20 bg-transparent text-xs md:text-sm h-8 md:h-9"
                            >
                              +{match.markets} More Markets
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="today" className="mt-3 md:mt-6">
                  <div className="space-y-3 md:space-y-4">
                    {upcomingMatches
                      .filter((match) => match.date === "Today")
                      .map((match) => (
                        <Card
                          key={match.id}
                          className="bg-black/40 border-amber-600/30 hover:bg-amber-600/10 transition-all duration-300"
                        >
                          <div className="p-3 md:p-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 md:mb-4 gap-2">
                              <div className="flex items-center gap-2 flex-wrap">
                                <Badge variant="secondary" className="bg-blue-600 text-white text-xs">
                                  {match.sport}
                                </Badge>
                                <span className="text-amber-400 text-xs md:text-sm font-medium">{match.league}</span>
                              </div>
                              <div className="flex items-center gap-1 text-gray-300 text-xs md:text-sm">
                                <Clock className="w-3 h-3" />
                                {match.time}
                              </div>
                            </div>
                            <div className="mb-3 md:mb-4">
                              <div className="text-white font-medium text-sm md:text-lg mb-1 md:mb-2">
                                {match.teams.home}
                              </div>
                              <div className="text-white font-medium text-sm md:text-lg">{match.teams.away}</div>
                            </div>
                            <div className="flex gap-1 md:gap-2">
                              <Button
                                size="sm"
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs md:text-sm h-8 md:h-9"
                              >
                                <span className="truncate">{match.teams.home}</span>
                                <span className="ml-1 font-bold">{match.odds.home}</span>
                              </Button>
                              {match.odds.draw && (
                                <Button
                                  size="sm"
                                  className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs md:text-sm h-8 md:h-9"
                                >
                                  <span className="truncate">Draw</span>
                                  <span className="ml-1 font-bold">{match.odds.draw}</span>
                                </Button>
                              )}
                              <Button
                                size="sm"
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm h-8 md:h-9"
                              >
                                <span className="truncate">{match.teams.away}</span>
                                <span className="ml-1 font-bold">{match.odds.away}</span>
                              </Button>
                            </div>
                          </div>
                        </Card>
                      ))}
                  </div>
                </TabsContent>

                <TabsContent value="live" className="mt-3 md:mt-6">
                  <div className="text-center py-8 md:py-12">
                    <div className="text-4xl md:text-6xl mb-3 md:mb-4">🔴</div>
                    <h3 className="text-white text-lg md:text-xl font-bold mb-2">No Live Events</h3>
                    <p className="text-gray-400 text-sm md:text-base">
                      Check back later for live betting opportunities
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar - Hidden on mobile, shown on larger screens */}
            <div className="hidden xl:block space-y-4 md:space-y-6">
              {/* Popular Bets */}
              <Card className="bg-black/40 border-amber-600/30">
                <div className="p-6">
                  <h2 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-amber-400" />
                    Popular Bets
                  </h2>
                  <div className="space-y-3">
                    {popularBets.map((bet, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        className="w-full justify-between bg-amber-900/20 hover:bg-amber-600/20 text-white border border-amber-600/20"
                      >
                        <div className="flex items-center gap-2">
                          <span>{bet.icon}</span>
                          <span className="text-sm">{bet.name}</span>
                        </div>
                        <Badge variant="secondary" className="bg-amber-600 text-white text-xs">
                          {bet.count}
                        </Badge>
                      </Button>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Quick Stats */}
              <Card className="bg-black/40 border-amber-600/30">
                <div className="p-6">
                  <h3 className="text-white text-lg font-bold mb-4">Quick Stats</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 text-sm">Total Events</span>
                      <span className="text-amber-400 font-bold">1,247</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 text-sm">Live Events</span>
                      <span className="text-red-400 font-bold">23</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 text-sm">Sports Covered</span>
                      <span className="text-blue-400 font-bold">15</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 text-sm">Avg. Payout</span>
                      <span className="text-green-400 font-bold">97.8%</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Promotions */}
              <Card className="bg-gradient-to-r from-purple-900/20 to-purple-800/20 border-purple-600/30">
                <div className="p-6">
                  <h3 className="text-white text-lg font-bold mb-2">Sports Bonus</h3>
                  <p className="text-purple-200 text-sm mb-4">Get 100% bonus on your first sports bet up to ₹5,000</p>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">Claim Bonus</Button>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
      <div className="md:hidden">
        <BottomNavigation currentPage="sportsbook" />
      </div>
    </div>
  )
}
