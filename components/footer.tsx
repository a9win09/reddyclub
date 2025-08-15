import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  MessageCircle,
  Shield,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Clock,
  Award,
  Users,
  Zap,
} from "lucide-react"

export default function Footer() {
  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "FAQ", href: "/faq" },
    { name: "Terms & Conditions", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Responsible Gaming", href: "/responsible-gaming" },
  ]

  const sportsLinks = [
    { name: "Cricket Betting", href: "/cricket" },
    { name: "Football Betting", href: "/football" },
    { name: "Tennis Betting", href: "/tennis" },
    { name: "Basketball Betting", href: "/basketball" },
    { name: "Live Betting", href: "/inplay" },
    { name: "Virtual Sports", href: "/virtual" },
  ]

  const casinoLinks = [
    { name: "Live Casino", href: "/live-casino" },
    { name: "Slot Games", href: "/slots" },
    { name: "Table Games", href: "/table-games" },
    { name: "Card Games", href: "/card-games" },
    { name: "Jackpot Games", href: "/jackpots" },
    { name: "New Games", href: "/new-games" },
  ]

  const paymentMethods = [
    { name: "UPI", logo: "💳" },
    { name: "Paytm", logo: "📱" },
    { name: "PhonePe", logo: "💰" },
    { name: "Google Pay", logo: "🏦" },
    { name: "Bank Transfer", logo: "🏧" },
    { name: "Crypto", logo: "₿" },
  ]

  return (
    <footer className="bg-black/60 border-t border-amber-600/30 mt-8 md:mt-12">
      {/* Support Section */}
      <section className="py-6 md:py-8 border-b border-amber-600/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* 24/7 Support */}
            <Card className="bg-gradient-to-r from-amber-900/20 to-amber-800/20 border-amber-600/30">
              <div className="p-4 md:p-6 text-center">
                <MessageCircle className="w-8 h-8 md:w-12 md:h-12 text-amber-400 mx-auto mb-3 md:mb-4" />
                <h3 className="text-white text-lg md:text-xl font-bold mb-2">
                  Need help? Our 24/7 support team is here for you anytime!
                </h3>
                <p className="text-amber-200 text-xs md:text-sm mb-3 md:mb-4">
                  Get instant assistance via WhatsApp, Live Chat, or Email
                </p>
                <div className="flex flex-col sm:flex-row gap-2 md:gap-3 justify-center">
                  <Button className="bg-green-600 hover:bg-green-700 text-white px-4 md:px-6 py-2 rounded-full font-medium inline-flex items-center gap-2 text-sm md:text-base">
                    <MessageCircle className="w-3 h-3 md:w-4 md:h-4" />
                    WhatsApp
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-6 py-2 rounded-full font-medium inline-flex items-center gap-2 text-sm md:text-base">
                    <Mail className="w-3 h-3 md:w-4 md:h-4" />
                    Live Chat
                  </Button>
                </div>
              </div>
            </Card>

            {/* Security Section */}
            <Card className="bg-black/40 border-green-600/30">
              <div className="p-4 md:p-6">
                <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                  <div className="bg-green-600 p-2 md:p-3 rounded-full">
                    <Shield className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white text-lg md:text-xl font-bold mb-1">100% Safe & Secure</h3>
                    <p className="text-green-200 text-xs md:text-sm">SSL Encrypted Protection</p>
                  </div>
                </div>
                <p className="text-gray-300 text-xs md:text-sm mb-3 md:mb-4">
                  Your data is safe with encrypted protection. Enjoy a secure and private connection with bank-level
                  security.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-green-600 text-white text-xs">
                    <Shield className="w-3 h-3 mr-1" />
                    SSL SECURE
                  </Badge>
                  <Badge variant="secondary" className="bg-blue-600 text-white text-xs">
                    <Award className="w-3 h-3 mr-1" />
                    LICENSED
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-6 md:py-8 border-b border-amber-600/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <Card className="bg-gradient-to-r from-purple-900/20 to-purple-800/20 border-purple-600/30">
            <div className="p-6 md:p-8 text-center">
              <h3 className="text-white text-xl md:text-2xl font-bold mb-2">Stay Updated with ReddyClub365</h3>
              <p className="text-purple-200 text-sm md:text-lg mb-4 md:mb-6">
                Get exclusive bonuses, betting tips, and latest promotions delivered to your inbox
              </p>
              <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-2 md:gap-3">
                <Input
                  placeholder="Enter your email address"
                  className="flex-1 bg-white border-gray-300 text-black placeholder-gray-500 text-sm md:text-base"
                />
                <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 md:px-8 text-sm md:text-base">
                  Subscribe
                </Button>
              </div>
              <p className="text-purple-300 text-xs mt-2 md:mt-3">
                By subscribing, you agree to receive promotional emails. Unsubscribe anytime.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Main Footer Content */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="mb-4 md:mb-6">
                <h2 className="text-amber-400 text-2xl md:text-3xl font-bold mb-3 md:mb-4">
                  REDDYCLUB<span className="text-white">365</span>
                </h2>
                <p className="text-gray-300 text-sm leading-relaxed mb-4 md:mb-6">
                  Reddyclub365 provides a smooth and secure betting experience with a variety of reliable payment
                  options. Whether you're placing bets on casino or sports, our platform ensures quick and hassle-free
                  transactions. Enjoy the convenience of seamless deposits and withdrawals, and focus on the thrill of
                  the game.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                <div className="flex items-center gap-2 md:gap-3 text-gray-300">
                  <Mail className="w-3 h-3 md:w-4 md:h-4 text-amber-400" />
                  <span className="text-xs md:text-sm">support@reddyclub365.com</span>
                </div>
                <div className="flex items-center gap-2 md:gap-3 text-gray-300">
                  <Phone className="w-3 h-3 md:w-4 md:h-4 text-amber-400" />
                  <span className="text-xs md:text-sm">+91 9876543210</span>
                </div>
                <div className="flex items-center gap-2 md:gap-3 text-gray-300">
                  <MapPin className="w-3 h-3 md:w-4 md:h-4 text-amber-400" />
                  <span className="text-xs md:text-sm">Mumbai, Maharashtra, India</span>
                </div>
                <div className="flex items-center gap-2 md:gap-3 text-gray-300">
                  <Clock className="w-3 h-3 md:w-4 md:h-4 text-amber-400" />
                  <span className="text-xs md:text-sm">24/7 Customer Support</span>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h4 className="text-white font-bold mb-2 md:mb-3 text-sm md:text-base">Follow Us</h4>
                <div className="flex gap-2 md:gap-3">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 p-1.5 md:p-2">
                    <Facebook className="w-3 h-3 md:w-4 md:h-4" />
                  </Button>
                  <Button size="sm" className="bg-sky-500 hover:bg-sky-600 p-1.5 md:p-2">
                    <Twitter className="w-3 h-3 md:w-4 md:h-4" />
                  </Button>
                  <Button size="sm" className="bg-pink-600 hover:bg-pink-700 p-1.5 md:p-2">
                    <Instagram className="w-3 h-3 md:w-4 md:h-4" />
                  </Button>
                  <Button size="sm" className="bg-red-600 hover:bg-red-700 p-1.5 md:p-2">
                    <Youtube className="w-3 h-3 md:w-4 md:h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold mb-3 md:mb-4 text-sm md:text-base">Quick Links</h4>
              <ul className="space-y-1.5 md:space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-amber-400 text-xs md:text-sm transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sports Betting */}
            <div>
              <h4 className="text-white font-bold mb-3 md:mb-4 text-sm md:text-base">Sports Betting</h4>
              <ul className="space-y-1.5 md:space-y-2">
                {sportsLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-amber-400 text-xs md:text-sm transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Casino Games */}
            <div>
              <h4 className="text-white font-bold mb-3 md:mb-4 text-sm md:text-base">Casino Games</h4>
              <ul className="space-y-1.5 md:space-y-2">
                {casinoLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-amber-400 text-xs md:text-sm transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-4 md:py-6 border-t border-amber-600/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-4 md:mb-6">
            <h4 className="text-white font-bold mb-3 md:mb-4 text-sm md:text-base">Accepted Payment Methods</h4>
            <div className="flex flex-wrap justify-center gap-2 md:gap-4">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="bg-black/40 border border-amber-600/30 rounded-lg p-2 md:p-3 flex items-center gap-1.5 md:gap-2 hover:bg-amber-600/20 transition-colors"
                >
                  <span className="text-base md:text-xl">{method.logo}</span>
                  <span className="text-white text-xs md:text-sm font-medium">{method.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-4 md:py-6 border-t border-amber-600/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
            <div className="flex flex-col items-center">
              <Users className="w-6 h-6 md:w-8 md:h-8 text-blue-400 mb-1 md:mb-2" />
              <h4 className="text-white font-bold text-base md:text-lg">1M+</h4>
              <p className="text-gray-400 text-xs md:text-sm">Active Users</p>
            </div>
            <div className="flex flex-col items-center">
              <Zap className="w-6 h-6 md:w-8 md:h-8 text-green-400 mb-1 md:mb-2" />
              <h4 className="text-white font-bold text-base md:text-lg">99.9%</h4>
              <p className="text-gray-400 text-xs md:text-sm">Uptime</p>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-6 h-6 md:w-8 md:h-8 text-amber-400 mb-1 md:mb-2" />
              <h4 className="text-white font-bold text-base md:text-lg">5 Years</h4>
              <p className="text-gray-400 text-xs md:text-sm">Experience</p>
            </div>
            <div className="flex flex-col items-center">
              <Shield className="w-6 h-6 md:w-8 md:h-8 text-purple-400 mb-1 md:mb-2" />
              <h4 className="text-white font-bold text-base md:text-lg">100%</h4>
              <p className="text-gray-400 text-xs md:text-sm">Secure</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Footer */}
      <section className="py-4 md:py-6 border-t border-amber-600/20 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-2 md:gap-6">
              <div className="bg-blue-600 px-2 md:px-3 py-1 rounded text-white text-xs font-bold">GAMECARE</div>
              <div className="bg-red-600 px-2 md:px-3 py-1 rounded text-white text-xs font-bold">18+</div>
              <div className="bg-green-600 px-2 md:px-3 py-1 rounded text-white text-xs font-bold">
                RESPONSIBLE GAMING
              </div>
            </div>
            <div className="text-center">
              <p className="text-amber-400 text-xs md:text-sm mb-1">
                © Copyright 2024. All Rights Reserved. Powered by Reddyclub365.
              </p>
              <p className="text-amber-400 text-xs md:text-sm">RULES & REGULATIONS © 2025</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gambling Disclaimer */}
      <section className="py-3 md:py-4 bg-black/60">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="text-gray-400 text-xs leading-relaxed text-center">
            <strong>Disclaimer:</strong> Please note that Gambling involves a financial risk and could be addictive over
            time if not practised within limits. Only 18+ people should use the services and should use it responsibly.
            Players should be aware of any laws governing themselves accordingly. This website is operated by
            ReddyClub365 and is licensed and regulated by the appropriate gaming authorities.
          </p>
        </div>
      </section>
    </footer>
  )
}
