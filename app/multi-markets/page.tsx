import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, TrendingDown, Search, BarChart3, DollarSign, Bitcoin, Globe, Zap, Activity } from "lucide-react"

export default function MultiMarketsPage() {
  const financialMarkets = [
    {
      symbol: "EUR/USD",
      name: "Euro / US Dollar",
      price: "1.0875",
      change: "+0.0023",
      changePercent: "+0.21%",
      trend: "up",
      volume: "2.4B",
      spread: "0.8",
    },
    {
      symbol: "GBP/USD",
      name: "British Pound / US Dollar",
      price: "1.2654",
      change: "-0.0045",
      changePercent: "-0.35%",
      trend: "down",
      volume: "1.8B",
      spread: "1.2",
    },
    {
      symbol: "USD/JPY",
      name: "US Dollar / Japanese Yen",
      price: "149.85",
      change: "+0.67",
      changePercent: "+0.45%",
      trend: "up",
      volume: "1.9B",
      spread: "1.5",
    },
    {
      symbol: "GOLD",
      name: "Gold Spot",
      price: "2,045.30",
      change: "+12.45",
      changePercent: "+0.61%",
      trend: "up",
      volume: "890M",
      spread: "0.5",
    },
    {
      symbol: "OIL",
      name: "Crude Oil WTI",
      price: "78.92",
      change: "-1.23",
      changePercent: "-1.53%",
      trend: "down",
      volume: "1.2B",
      spread: "0.3",
    },
  ]

  const cryptoMarkets = [
    {
      symbol: "BTC/USD",
      name: "Bitcoin",
      price: "43,250.00",
      change: "+1,245.50",
      changePercent: "+2.97%",
      trend: "up",
      volume: "28.5B",
      marketCap: "847B",
    },
    {
      symbol: "ETH/USD",
      name: "Ethereum",
      price: "2,685.40",
      change: "+89.20",
      changePercent: "+3.44%",
      trend: "up",
      volume: "15.2B",
      marketCap: "323B",
    },
    {
      symbol: "BNB/USD",
      name: "Binance Coin",
      price: "315.80",
      change: "-8.45",
      changePercent: "-2.61%",
      trend: "down",
      volume: "2.1B",
      marketCap: "47B",
    },
    {
      symbol: "ADA/USD",
      name: "Cardano",
      price: "0.4825",
      change: "+0.0156",
      changePercent: "+3.34%",
      trend: "up",
      volume: "890M",
      marketCap: "17B",
    },
    {
      symbol: "SOL/USD",
      name: "Solana",
      price: "98.45",
      change: "+4.23",
      changePercent: "+4.49%",
      trend: "up",
      volume: "3.2B",
      marketCap: "42B",
    },
  ]

  const stockIndices = [
    {
      symbol: "SPX500",
      name: "S&P 500",
      price: "4,785.23",
      change: "+23.45",
      changePercent: "+0.49%",
      trend: "up",
    },
    {
      symbol: "NAS100",
      name: "NASDAQ 100",
      price: "16,892.34",
      change: "-45.67",
      changePercent: "-0.27%",
      trend: "down",
    },
    {
      symbol: "UK100",
      name: "FTSE 100",
      price: "7,623.45",
      change: "+12.89",
      changePercent: "+0.17%",
      trend: "up",
    },
    {
      symbol: "GER40",
      name: "DAX 40",
      price: "16,234.56",
      change: "+89.23",
      changePercent: "+0.55%",
      trend: "up",
    },
  ]

  const commodities = [
    {
      symbol: "SILVER",
      name: "Silver Spot",
      price: "24.85",
      change: "+0.45",
      changePercent: "+1.84%",
      trend: "up",
    },
    {
      symbol: "COPPER",
      name: "Copper",
      price: "3.89",
      change: "-0.12",
      changePercent: "-2.99%",
      trend: "down",
    },
    {
      symbol: "NATGAS",
      name: "Natural Gas",
      price: "2.67",
      change: "+0.08",
      changePercent: "+3.09%",
      trend: "up",
    },
    {
      symbol: "WHEAT",
      name: "Wheat",
      price: "6.45",
      change: "-0.23",
      changePercent: "-3.44%",
      trend: "down",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-900 via-amber-800 to-amber-900">
      <Header />
      <div className="flex pt-16">
        <Sidebar />
        <main className="flex-1 p-6 pb-20 md:pb-6">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-white text-3xl font-bold flex items-center gap-3">
                <BarChart3 className="w-8 h-8 text-amber-400" />
                Multi Markets
              </h1>
              <div className="flex items-center gap-4">
                <Badge variant="secondary" className="bg-green-600 text-white">
                  <Activity className="w-4 h-4 mr-1" />
                  Markets Open
                </Badge>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search markets..."
                    className="pl-10 bg-black/40 border-amber-600/30 text-white placeholder-gray-400"
                  />
                </div>
              </div>
            </div>
            <p className="text-amber-200 text-lg">
              Trade across multiple asset classes with competitive spreads and real-time pricing
            </p>
          </div>

          {/* Market Overview Cards */}
          <section className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border-blue-600/30">
                <div className="p-6 text-center">
                  <DollarSign className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <h3 className="text-blue-400 text-2xl font-bold mb-1">150+</h3>
                  <p className="text-white text-sm">Forex Pairs</p>
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-orange-900/20 to-orange-800/20 border-orange-600/30">
                <div className="p-6 text-center">
                  <Bitcoin className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                  <h3 className="text-orange-400 text-2xl font-bold mb-1">50+</h3>
                  <p className="text-white text-sm">Cryptocurrencies</p>
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-green-900/20 to-green-800/20 border-green-600/30">
                <div className="p-6 text-center">
                  <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <h3 className="text-green-400 text-2xl font-bold mb-1">200+</h3>
                  <p className="text-white text-sm">Stock Indices</p>
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-purple-900/20 to-purple-800/20 border-purple-600/30">
                <div className="p-6 text-center">
                  <Globe className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <h3 className="text-purple-400 text-2xl font-bold mb-1">30+</h3>
                  <p className="text-white text-sm">Commodities</p>
                </div>
              </Card>
            </div>
          </section>

          {/* Markets Tabs */}
          <Tabs defaultValue="forex" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-black/40 border border-amber-600/30">
              <TabsTrigger value="forex" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                Forex
              </TabsTrigger>
              <TabsTrigger value="crypto" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                Crypto
              </TabsTrigger>
              <TabsTrigger value="indices" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                Indices
              </TabsTrigger>
              <TabsTrigger
                value="commodities"
                className="data-[state=active]:bg-amber-600 data-[state=active]:text-white"
              >
                Commodities
              </TabsTrigger>
            </TabsList>

            <TabsContent value="forex" className="mt-6">
              <div className="space-y-4">
                {financialMarkets.map((market, index) => (
                  <Card
                    key={index}
                    className="bg-black/40 border-amber-600/30 hover:bg-amber-600/10 transition-all duration-300"
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div>
                            <h3 className="text-white font-bold text-lg">{market.symbol}</h3>
                            <p className="text-gray-400 text-sm">{market.name}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-white font-bold text-xl">{market.price}</p>
                            <div className="flex items-center gap-1">
                              {market.trend === "up" ? (
                                <TrendingUp className="w-4 h-4 text-green-400" />
                              ) : (
                                <TrendingDown className="w-4 h-4 text-red-400" />
                              )}
                              <span
                                className={`text-sm font-medium ${
                                  market.trend === "up" ? "text-green-400" : "text-red-400"
                                }`}
                              >
                                {market.change} ({market.changePercent})
                              </span>
                            </div>
                          </div>
                          <div className="text-right text-sm text-gray-400">
                            <p>Volume: {market.volume}</p>
                            <p>Spread: {market.spread} pips</p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white px-6">
                              Buy
                            </Button>
                            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white px-6">
                              Sell
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="crypto" className="mt-6">
              <div className="space-y-4">
                {cryptoMarkets.map((crypto, index) => (
                  <Card
                    key={index}
                    className="bg-black/40 border-amber-600/30 hover:bg-amber-600/10 transition-all duration-300"
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                            <Bitcoin className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-white font-bold text-lg">{crypto.symbol}</h3>
                            <p className="text-gray-400 text-sm">{crypto.name}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-white font-bold text-xl">${crypto.price}</p>
                            <div className="flex items-center gap-1">
                              {crypto.trend === "up" ? (
                                <TrendingUp className="w-4 h-4 text-green-400" />
                              ) : (
                                <TrendingDown className="w-4 h-4 text-red-400" />
                              )}
                              <span
                                className={`text-sm font-medium ${
                                  crypto.trend === "up" ? "text-green-400" : "text-red-400"
                                }`}
                              >
                                {crypto.change} ({crypto.changePercent})
                              </span>
                            </div>
                          </div>
                          <div className="text-right text-sm text-gray-400">
                            <p>Volume: ${crypto.volume}</p>
                            <p>Market Cap: ${crypto.marketCap}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white px-6">
                              Long
                            </Button>
                            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white px-6">
                              Short
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="indices" className="mt-6">
              <div className="space-y-4">
                {stockIndices.map((index, idx) => (
                  <Card
                    key={idx}
                    className="bg-black/40 border-amber-600/30 hover:bg-amber-600/10 transition-all duration-300"
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-white font-bold text-lg">{index.symbol}</h3>
                          <p className="text-gray-400 text-sm">{index.name}</p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-white font-bold text-xl">{index.price}</p>
                            <div className="flex items-center gap-1">
                              {index.trend === "up" ? (
                                <TrendingUp className="w-4 h-4 text-green-400" />
                              ) : (
                                <TrendingDown className="w-4 h-4 text-red-400" />
                              )}
                              <span
                                className={`text-sm font-medium ${
                                  index.trend === "up" ? "text-green-400" : "text-red-400"
                                }`}
                              >
                                {index.change} ({index.changePercent})
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white px-6">
                              Buy
                            </Button>
                            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white px-6">
                              Sell
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="commodities" className="mt-6">
              <div className="space-y-4">
                {commodities.map((commodity, index) => (
                  <Card
                    key={index}
                    className="bg-black/40 border-amber-600/30 hover:bg-amber-600/10 transition-all duration-300"
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-white font-bold text-lg">{commodity.symbol}</h3>
                          <p className="text-gray-400 text-sm">{commodity.name}</p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-white font-bold text-xl">${commodity.price}</p>
                            <div className="flex items-center gap-1">
                              {commodity.trend === "up" ? (
                                <TrendingUp className="w-4 h-4 text-green-400" />
                              ) : (
                                <TrendingDown className="w-4 h-4 text-red-400" />
                              )}
                              <span
                                className={`text-sm font-medium ${
                                  commodity.trend === "up" ? "text-green-400" : "text-red-400"
                                }`}
                              >
                                {commodity.change} ({commodity.changePercent})
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white px-6">
                              Buy
                            </Button>
                            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white px-6">
                              Sell
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Trading Features */}
          <section className="mt-8">
            <h2 className="text-white text-xl font-bold mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              Trading Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border-blue-600/30">
                <div className="p-6">
                  <h3 className="text-blue-400 text-lg font-bold mb-2">Leverage Trading</h3>
                  <p className="text-white text-sm mb-4">Trade with up to 1:500 leverage on major currency pairs</p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Learn More</Button>
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-green-900/20 to-green-800/20 border-green-600/30">
                <div className="p-6">
                  <h3 className="text-green-400 text-lg font-bold mb-2">Copy Trading</h3>
                  <p className="text-white text-sm mb-4">Follow and copy successful traders automatically</p>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">Start Copying</Button>
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-purple-900/20 to-purple-800/20 border-purple-600/30">
                <div className="p-6">
                  <h3 className="text-purple-400 text-lg font-bold mb-2">Advanced Charts</h3>
                  <p className="text-white text-sm mb-4">Professional trading tools and technical indicators</p>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">View Charts</Button>
                </div>
              </Card>
            </div>
          </section>
        </main>
      </div>
      <BottomNavigation currentPage="multi-markets" />
    </div>
  )
}
