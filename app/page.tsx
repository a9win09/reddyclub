import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import MainContent from "@/components/main-content"
import MobileContent from "@/components/mobile-content"
import BottomNavigation from "@/components/bottom-navigation"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-900 via-amber-800 to-amber-900">
      <Header />

      <div className="hidden lg:flex pt-16">
        <Sidebar />
        <div className="flex-1 lg:ml-0">
          <MainContent />
        </div>
      </div>

      <div className="lg:hidden pt-16">
        <MobileContent />
        <BottomNavigation currentPage="home" />
      </div>
    </div>
  )
}
