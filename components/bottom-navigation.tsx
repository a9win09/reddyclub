import Link from "next/link"
import { Home, Play, TrendingUp, Gamepad2, Settings } from "lucide-react"

interface BottomNavigationProps {
  currentPage?: string
}

export default function BottomNavigation({ currentPage = "home" }: BottomNavigationProps) {
  const navItems = [
    { name: "Sportsbook", href: "/sportsbook", icon: TrendingUp, key: "sportsbook" },
    { name: "In-play", href: "/inplay", icon: Play, key: "inplay" },
    { name: "Home", href: "/", icon: Home, key: "home" },
    { name: "Casino", href: "/casino", icon: Gamepad2, key: "casino" },
    { name: "Preferences", href: "/preferences", icon: Settings, key: "preferences" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-sm border-t border-amber-600/30 px-4 py-2 z-50 md:hidden">
      <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.key
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={`flex flex-col items-center py-2 px-1 rounded-lg transition-colors ${
                  isActive ? "text-amber-400 bg-amber-400/10" : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{item.name}</span>
              </div>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
