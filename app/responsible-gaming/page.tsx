import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import BottomNavigation from "@/components/bottom-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Shield, Clock, AlertTriangle, Phone, Users, Lock, HelpCircle } from "lucide-react"

export default function ResponsibleGamingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-950 to-black">
      <Header />

      <div className="flex pt-16">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        <main className="flex-1 lg:ml-64 p-4 lg:p-6 pb-20 md:pb-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                <Heart className="w-4 h-4 text-black" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">RESPONSIBLE GAMING</h1>
            </div>

            {/* Hero Section */}
            <Card className="bg-gradient-to-r from-green-600 to-emerald-600 border-0 p-8 mb-8">
              <div className="text-center">
                <Heart className="w-12 h-12 text-white mx-auto mb-4" />
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">Gaming Should Be Fun</h2>
                <p className="text-white/90 max-w-3xl mx-auto">
                  We are committed to promoting responsible gaming and providing a safe environment for all players.
                  Gaming should be entertaining, not a source of problems.
                </p>
              </div>
            </Card>

            <div className="space-y-8">
              {/* Warning Signs */}
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Warning Signs</h2>
                </div>
                <p className="text-amber-100 text-sm mb-4">
                  Be aware of these warning signs that may indicate problem gambling:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-amber-100 text-sm">• Spending more money than you can afford</p>
                    <p className="text-amber-100 text-sm">• Chasing losses with bigger bets</p>
                    <p className="text-amber-100 text-sm">• Gambling to escape problems or negative feelings</p>
                    <p className="text-amber-100 text-sm">• Lying about gambling activities</p>
                    <p className="text-amber-100 text-sm">• Neglecting work, family, or social responsibilities</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-amber-100 text-sm">• Borrowing money to gamble</p>
                    <p className="text-amber-100 text-sm">• Feeling anxious or depressed about gambling</p>
                    <p className="text-amber-100 text-sm">• Unable to stop or control gambling urges</p>
                    <p className="text-amber-100 text-sm">• Gambling for longer periods than intended</p>
                    <p className="text-amber-100 text-sm">• Thinking about gambling constantly</p>
                  </div>
                </div>
              </Card>

              {/* Self-Assessment Tools */}
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <HelpCircle className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Self-Assessment</h2>
                </div>
                <p className="text-amber-100 text-sm mb-4">
                  Take our quick self-assessment to evaluate your gambling habits:
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-amber-900/30 border-amber-700 p-4">
                    <h3 className="font-semibold text-amber-400 mb-3">Quick Check Questions</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>1. Do you gamble more than you originally intended?</p>
                      <p>2. Have you ever lied about your gambling activities?</p>
                      <p>3. Do you gamble to escape problems or feelings?</p>
                      <p>4. Have you tried to cut down but couldn't?</p>
                      <p>5. Do you feel restless when not gambling?</p>
                    </div>
                    <Button className="bg-amber-600 hover:bg-amber-700 text-black mt-4 w-full">
                      Take Full Assessment
                    </Button>
                  </Card>
                  <Card className="bg-amber-900/30 border-amber-700 p-4">
                    <h3 className="font-semibold text-amber-400 mb-3">Professional Help</h3>
                    <p className="text-amber-100 text-sm mb-4">
                      If you answered "yes" to any questions, consider seeking professional help or using our
                      responsible gaming tools.
                    </p>
                    <Button
                      variant="outline"
                      className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black bg-transparent w-full"
                    >
                      Find Support Resources
                    </Button>
                  </Card>
                </div>
              </Card>

              {/* Control Tools */}
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Lock className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Control Tools</h2>
                </div>
                <p className="text-amber-100 text-sm mb-6">
                  Use these tools to help manage your gaming activity and stay in control:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-blue-600/20 border-blue-600/50 p-4">
                    <Clock className="w-8 h-8 text-blue-400 mb-3" />
                    <h3 className="font-semibold text-white mb-2">Deposit Limits</h3>
                    <p className="text-blue-100 text-sm mb-4">
                      Set daily, weekly, or monthly deposit limits to control your spending.
                    </p>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                      Set Limits
                    </Button>
                  </Card>

                  <Card className="bg-purple-600/20 border-purple-600/50 p-4">
                    <Shield className="w-8 h-8 text-purple-400 mb-3" />
                    <h3 className="font-semibold text-white mb-2">Loss Limits</h3>
                    <p className="text-purple-100 text-sm mb-4">
                      Set maximum loss amounts to prevent excessive losses.
                    </p>
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white w-full">
                      Set Limits
                    </Button>
                  </Card>

                  <Card className="bg-green-600/20 border-green-600/50 p-4">
                    <Clock className="w-8 h-8 text-green-400 mb-3" />
                    <h3 className="font-semibold text-white mb-2">Session Time</h3>
                    <p className="text-green-100 text-sm mb-4">Set time limits for your gaming sessions.</p>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white w-full">
                      Set Timer
                    </Button>
                  </Card>

                  <Card className="bg-red-600/20 border-red-600/50 p-4">
                    <AlertTriangle className="w-8 h-8 text-red-400 mb-3" />
                    <h3 className="font-semibold text-white mb-2">Self-Exclusion</h3>
                    <p className="text-red-100 text-sm mb-4">
                      Temporarily or permanently exclude yourself from gaming.
                    </p>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white w-full">
                      Self-Exclude
                    </Button>
                  </Card>

                  <Card className="bg-orange-600/20 border-orange-600/50 p-4">
                    <Users className="w-8 h-8 text-orange-400 mb-3" />
                    <h3 className="font-semibold text-white mb-2">Reality Check</h3>
                    <p className="text-orange-100 text-sm mb-4">
                      Get regular reminders about your gaming time and spending.
                    </p>
                    <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white w-full">
                      Enable Alerts
                    </Button>
                  </Card>

                  <Card className="bg-teal-600/20 border-teal-600/50 p-4">
                    <Lock className="w-8 h-8 text-teal-400 mb-3" />
                    <h3 className="font-semibold text-white mb-2">Cool-Off Period</h3>
                    <p className="text-teal-100 text-sm mb-4">Take a short break from gaming (24 hours to 6 weeks).</p>
                    <Button size="sm" className="bg-teal-600 hover:bg-teal-700 text-white w-full">
                      Take Break
                    </Button>
                  </Card>
                </div>
              </Card>

              {/* Support Resources */}
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Phone className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-bold text-white">Support Resources</h2>
                </div>
                <p className="text-amber-100 text-sm mb-6">
                  If you need help with gambling problems, these organizations provide free, confidential support:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <Card className="bg-amber-900/30 border-amber-700 p-4">
                      <h3 className="font-semibold text-amber-400 mb-2">National Helplines</h3>
                      <div className="space-y-2 text-amber-100 text-sm">
                        <p>• Gambling Helpline: 1800-123-4567</p>
                        <p>• Crisis Support: 1800-987-6543</p>
                        <p>• Mental Health Support: 1800-456-7890</p>
                      </div>
                    </Card>
                    <Card className="bg-amber-900/30 border-amber-700 p-4">
                      <h3 className="font-semibold text-amber-400 mb-2">Online Resources</h3>
                      <div className="space-y-2 text-amber-100 text-sm">
                        <p>• GamCare: www.gamcare.org.uk</p>
                        <p>• Gamblers Anonymous: www.gamblersanonymous.org</p>
                        <p>• BeGambleAware: www.begambleaware.org</p>
                      </div>
                    </Card>
                  </div>
                  <div className="space-y-4">
                    <Card className="bg-amber-900/30 border-amber-700 p-4">
                      <h3 className="font-semibold text-amber-400 mb-2">Professional Support</h3>
                      <div className="space-y-2 text-amber-100 text-sm">
                        <p>• Licensed counselors and therapists</p>
                        <p>• Support groups and meetings</p>
                        <p>• Financial counseling services</p>
                        <p>• Family support programs</p>
                      </div>
                    </Card>
                    <Card className="bg-amber-900/30 border-amber-700 p-4">
                      <h3 className="font-semibold text-amber-400 mb-2">Our Commitment</h3>
                      <p className="text-amber-100 text-sm">
                        Our customer support team is trained to identify and assist players who may be experiencing
                        problems. We work with leading responsible gaming organizations to provide the best support
                        possible.
                      </p>
                    </Card>
                  </div>
                </div>
              </Card>

              {/* Tips for Responsible Gaming */}
              <Card className="bg-amber-950/50 border-amber-800 p-6">
                <h2 className="text-xl font-bold text-white mb-4">Tips for Responsible Gaming</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-amber-400 mb-3">Do's</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>✓ Set a budget before you start gaming</p>
                      <p>✓ Take regular breaks from gaming</p>
                      <p>✓ Keep gaming fun and entertaining</p>
                      <p>✓ Only gamble with money you can afford to lose</p>
                      <p>✓ Seek help if you're concerned about your gaming</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-amber-400 mb-3">Don'ts</h3>
                    <div className="space-y-2 text-amber-100 text-sm">
                      <p>✗ Don't chase your losses</p>
                      <p>✗ Don't gamble when upset or depressed</p>
                      <p>✗ Don't borrow money to gamble</p>
                      <p>✗ Don't let gaming interfere with responsibilities</p>
                      <p>✗ Don't ignore the warning signs</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>

      <BottomNavigation currentPage="preferences" />
    </div>
  )
}
