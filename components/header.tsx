"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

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

  return (
    <header className="bg-black/90 border-b border-amber-600/30 px-3 py-2 fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between">
        
        <div className="flex items-center space-x-3">
          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="text-white p-2 lg:hidden">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bg-black/95 border-amber-600/30 p-0">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex items-center justify-between p-4 border-b border-amber-600/30">
                <div className="text-amber-400 font-bold text-xl">
                  REDDYCLUB
                  <span className="text-sm ml-1">365</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="text-white p-2">
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="p-3 h-full overflow-y-auto">
              <div className="space-y-1 md:space-y-2">
        {sports.map((sport, index) => (
          <Link key={index} href={sport.link} onClick={() => setIsOpen(false)}>
            <div className="flex items-center space-x-2 md:space-x-3 p-2 md:p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors touch-manipulation">
              <div
                className={`w-5 h-5 md:w-6 md:h-6 rounded-full ${sport.color} flex items-center justify-center text-xs flex-shrink-0`}
              >
                {sport.icon}
              </div>
              <span className="text-white text-xs md:text-sm truncate">{sport.name}</span>
            </div>
          </Link>
        ))}
      </div>

                <div className="mt-8 pt-4 border-t border-amber-600/30">
                  <h3 className="text-gray-400 text-xs uppercase tracking-wider mb-4">Other Menu</h3>
                  <div className="space-y-2">
                    <Link href="/promotions" onClick={() => setIsOpen(false)}>
                      <div className="flex items-center space-x-3 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors touch-manipulation">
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
                    </Link>

                    <div className="flex items-center space-x-3 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors touch-manipulation">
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

                    <div className="flex items-center space-x-3 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors touch-manipulation">
                      <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                        </svg>
                      </div>
                      <span className="text-white text-sm">Game Rules</span>
                    </div>

                    <div className="flex items-center justify-between p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors touch-manipulation">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span className="text-white text-sm">Language : EN</span>
                      </div>
                      <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>

                    <div className="flex items-center space-x-3 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors touch-manipulation">
                      <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-white text-sm">Theme</span>
                    </div>

                    <Link href="/preferences" onClick={() => setIsOpen(false)}>
                      <div className="flex items-center space-x-3 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors touch-manipulation">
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
                    </Link>
                  </div>

                  <div className="mt-4 pt-3 border-t border-amber-600/20">
            <h4 className="text-gray-400 text-xs uppercase tracking-wider mb-2">Casino Games</h4>
            <div className="space-y-1">
              <Link href="/live-casino" onClick={() => setIsOpen(false)}>
                <div className="flex items-center space-x-2 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors text-xs">
                  <span className="text-amber-400">•</span>
                  <span className="text-white">Live Casino</span>
                </div>
              </Link>
              <Link href="/slot-games" onClick={() => setIsOpen(false)}>
                <div className="flex items-center space-x-2 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors text-xs">
                  <span className="text-amber-400">•</span>
                  <span className="text-white">Slot Games</span>
                </div>
              </Link>
              <Link href="/table-games" onClick={() => setIsOpen(false)}>
                <div className="flex items-center space-x-2 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors text-xs">
                  <span className="text-amber-400">•</span>
                  <span className="text-white">Table Games</span>
                </div>
              </Link>
              <Link href="/card-games" onClick={() => setIsOpen(false)}>
                <div className="flex items-center space-x-2 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors text-xs">
                  <span className="text-amber-400">•</span>
                  <span className="text-white">Card Games</span>
                </div>
              </Link>
              <Link href="/jackpot-games" onClick={() => setIsOpen(false)}>
                <div className="flex items-center space-x-2 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors text-xs">
                  <span className="text-amber-400">•</span>
                  <span className="text-white">Jackpot Games</span>
                </div>
              </Link>
              <Link href="/new-games" onClick={() => setIsOpen(false)}>
                <div className="flex items-center space-x-2 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors text-xs">
                  <span className="text-amber-400">•</span>
                  <span className="text-white">New Games</span>
                </div>
              </Link>
            </div>
          </div>

                  <div className="mt-6 pt-4 border-t border-amber-600/30">
                    <h3 className="text-gray-400 text-xs uppercase tracking-wider mb-4">Security & Logout</h3>
                    <div className="flex items-center space-x-3 p-2 hover:bg-amber-600/20 rounded cursor-pointer transition-colors touch-manipulation">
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
                    <div className="mt-4">
                      <button className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 px-4 rounded-lg font-medium hover:from-red-700 hover:to-red-800 transition-all duration-200 text-sm touch-manipulation">
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="text-amber-400 font-bold text-lg">
            REDDYCLUB
            <span className="text-sm ml-1">365</span>
          </Link>
        </div>

        <div className="flex items-center space-x-2">
          {/* Balance Info */}
          <div className="bg-green-600 text-white px-2 py-1 rounded text-xs font-medium">P</div>
          <div className="text-white text-xs">
            <div className="flex items-center space-x-2">
              <span>Bal:0.00 Vkmalani9950</span>
            </div>
            <div className="flex items-center space-x-2 text-amber-400">
              <span>Exp:0.00</span>
              <span>Bonus: 0.00</span>
            </div>
          </div>

          {/* Profile Icon */}
          <div className="bg-gray-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold">
            <span>SK</span>
            <span className="text-[8px] ml-1">IN</span>
          </div>
        </div>

        {/* Desktop Navigation - Hidden on mobile */}
        <nav className="hidden lg:flex items-center space-x-1">
          <Link href="/">
            <Button
              variant="secondary"
              className="bg-amber-600 hover:bg-amber-700 text-black font-medium px-4 xl:px-6 py-2 rounded-full"
            >
              Home
            </Button>
          </Link>
          <Link href="/inplay">
            <Button variant="ghost" className="text-white hover:text-amber-400 px-3 xl:px-4 py-2">
              Inplay
            </Button>
          </Link>
          <Link href="/sportsbook">
            <Button variant="ghost" className="text-white hover:text-amber-400 px-3 xl:px-4 py-2">
              Sportsbook
            </Button>
          </Link>
          <Link href="/casino">
            <Button variant="ghost" className="text-white hover:text-amber-400 px-3 xl:px-4 py-2">
              Casino
            </Button>
          </Link>
          <Link href="/multi-markets">
            <Button variant="ghost" className="text-white hover:text-amber-400 px-3 xl:px-4 py-2">
              Multi Markets
            </Button>
          </Link>
        </nav>

        {/* Desktop Login Button */}
        <Link href="/login" className="hidden lg:block">
          <Button className="bg-amber-600 hover:bg-amber-700 text-black font-medium px-6 py-2 rounded-full">
            Login
          </Button>
        </Link>
      </div>
    </header>
  )
}
