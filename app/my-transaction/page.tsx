import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Search, Filter, Download, ArrowUpDown, TrendingUp, TrendingDown } from "lucide-react"

export default function MyTransactionPage() {
  const transactions = [
    { id: "TXN001", type: "Deposit", amount: 1000, status: "Completed", date: "2024-01-15", method: "UPI" },
    { id: "TXN002", type: "Withdraw", amount: 500, status: "Processing", date: "2024-01-14", method: "Bank Transfer" },
    { id: "TXN003", type: "Bet", amount: 200, status: "Completed", date: "2024-01-14", method: "Wallet" },
    { id: "TXN004", type: "Bonus", amount: 100, status: "Completed", date: "2024-01-13", method: "System" },
    { id: "TXN005", type: "Deposit", amount: 2000, status: "Completed", date: "2024-01-12", method: "Card" },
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
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                <FileText className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">MY TRANSACTIONS</h1>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card className="bg-gradient-to-r from-green-600 to-emerald-600 border-0 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Total Deposits</p>
                    <p className="text-2xl font-bold text-white">₹3,000</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-white/60" />
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-red-600 to-rose-600 border-0 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Total Withdrawals</p>
                    <p className="text-2xl font-bold text-white">₹500</p>
                  </div>
                  <TrendingDown className="w-8 h-8 text-white/60" />
                </div>
              </Card>
              <Card className="bg-gradient-to-r from-amber-600 to-orange-600 border-0 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Net Balance</p>
                    <p className="text-2xl font-bold text-white">₹2,600</p>
                  </div>
                  <ArrowUpDown className="w-8 h-8 text-white/60" />
                </div>
              </Card>
            </div>

            {/* Filters */}
            <Card className="bg-amber-950/50 border-amber-800 p-4 mb-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-amber-400" />
                    <Input
                      placeholder="Search transactions..."
                      className="pl-10 bg-amber-900/50 border-amber-700 text-white placeholder:text-amber-300"
                    />
                  </div>
                </div>
                <Select>
                  <SelectTrigger className="w-full lg:w-48 bg-amber-900/50 border-amber-700 text-white">
                    <SelectValue placeholder="Transaction Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="deposit">Deposit</SelectItem>
                    <SelectItem value="withdraw">Withdraw</SelectItem>
                    <SelectItem value="bet">Bet</SelectItem>
                    <SelectItem value="bonus">Bonus</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-full lg:w-48 bg-amber-900/50 border-amber-700 text-white">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-amber-600 hover:bg-amber-700 text-black">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </Card>

            {/* Transactions Table */}
            <Card className="bg-amber-950/50 border-amber-800">
              <div className="p-4 border-b border-amber-800 flex justify-between items-center">
                <h2 className="text-lg font-bold text-white">Recent Transactions</h2>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-amber-800">
                      <th className="text-left p-4 text-amber-400 font-semibold">Transaction ID</th>
                      <th className="text-left p-4 text-amber-400 font-semibold">Type</th>
                      <th className="text-left p-4 text-amber-400 font-semibold">Amount</th>
                      <th className="text-left p-4 text-amber-400 font-semibold">Status</th>
                      <th className="text-left p-4 text-amber-400 font-semibold">Date</th>
                      <th className="text-left p-4 text-amber-400 font-semibold">Method</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction) => (
                      <tr key={transaction.id} className="border-b border-amber-900/50 hover:bg-amber-900/20">
                        <td className="p-4 text-white font-mono text-sm">{transaction.id}</td>
                        <td className="p-4">
                          <Badge
                            variant="secondary"
                            className={`${
                              transaction.type === "Deposit"
                                ? "bg-green-600/20 text-green-400"
                                : transaction.type === "Withdraw"
                                  ? "bg-red-600/20 text-red-400"
                                  : transaction.type === "Bonus"
                                    ? "bg-amber-600/20 text-amber-400"
                                    : "bg-blue-600/20 text-blue-400"
                            }`}
                          >
                            {transaction.type}
                          </Badge>
                        </td>
                        <td className="p-4 text-white font-semibold">₹{transaction.amount}</td>
                        <td className="p-4">
                          <Badge
                            variant="secondary"
                            className={`${
                              transaction.status === "Completed"
                                ? "bg-green-600/20 text-green-400"
                                : transaction.status === "Processing"
                                  ? "bg-yellow-600/20 text-yellow-400"
                                  : "bg-red-600/20 text-red-400"
                            }`}
                          >
                            {transaction.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-amber-200">{transaction.date}</td>
                        <td className="p-4 text-amber-200">{transaction.method}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="preferences" />
    </div>
  )
}
