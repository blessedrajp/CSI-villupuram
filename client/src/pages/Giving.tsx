import SectionHeader from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreditCard, Smartphone, Building2, Heart, Users, Home, GraduationCap } from "lucide-react";

const givingFunds = [
  { id: "general", name: "General Fund", description: "Supports overall church operations and ministries" },
  { id: "missions", name: "Missions Fund", description: "Local and global mission work" },
  { id: "building", name: "Building Fund", description: "Facility maintenance and improvements" },
  { id: "outreach", name: "Community Outreach", description: "Programs serving our local community" },
  { id: "youth", name: "Youth Ministry", description: "Programs and activities for young people" },
  { id: "music", name: "Music Ministry", description: "Instruments, equipment, and music programs" }
];

export default function Giving() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Generous Giving"
          subtitle="Join us in supporting God's work through faithful stewardship and generous hearts."
        />

        {/* Biblical Foundation */}
        <div className="bg-primary/5 rounded-2xl p-12 mb-20">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">Why We Give</h2>
            <blockquote className="text-xl text-gray-700 mb-6 leading-relaxed italic">
              "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, 
              for God loves a cheerful giver." - 2 Corinthians 9:7
            </blockquote>
            <p className="text-lg text-gray-600 leading-relaxed">
              Giving is an act of worship and a response to God's generosity toward us. Through your faithful giving, 
              you become a partner in ministry, helping us share the Gospel, serve our community, and care for those in need.
            </p>
          </div>
        </div>

        {/* Giving Options */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Online Giving */}
          <Card className="bg-white rounded-xl shadow-lg border border-gray-100">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-2xl text-gray-900 mb-2">Online Giving</h3>
                <p className="text-gray-600">Secure, convenient, and available 24/7</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Fund</label>
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choose where to direct your gift" />
                    </SelectTrigger>
                    <SelectContent>
                      {givingFunds.map((fund) => (
                        <SelectItem key={fund.id} value={fund.id}>
                          {fund.name} - {fund.description}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    $25
                  </Button>
                  <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    $50
                  </Button>
                  <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    $100
                  </Button>
                  <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    $250
                  </Button>
                </div>

                <Button className="w-full bg-primary text-white hover:bg-primary/90 py-3 text-lg">
                  Give Now
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  Secure payment processing • Tax-deductible receipts provided
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Other Giving Methods */}
          <div className="space-y-8">
            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="flex items-start space-x-4 p-0">
                <div className="bg-secondary/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Smartphone className="h-6 w-6 text-secondary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Mobile Payment</h3>
                  <p className="text-gray-600 text-sm mb-3">Use your smartphone for quick and easy giving</p>
                  <div className="space-y-1 text-sm text-gray-700">
                    <p><strong>UPI ID:</strong> csichurch@upi</p>
                    <p><strong>PayPal:</strong> giving@csichurch.org</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="flex items-start space-x-4 p-0">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Bank Transfer</h3>
                  <p className="text-gray-600 text-sm mb-3">Direct bank transfer for larger donations</p>
                  <div className="space-y-1 text-sm text-gray-700">
                    <p><strong>Account:</strong> CSI Church Ministry</p>
                    <p><strong>Account #:</strong> 1234567890</p>
                    <p><strong>Routing #:</strong> 987654321</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="flex items-start space-x-4 p-0">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 text-lg">💰</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">In-Person Giving</h3>
                  <p className="text-gray-600 text-sm mb-3">Traditional offering during worship services</p>
                  <div className="space-y-1 text-sm text-gray-700">
                    <p>• Offering boxes available during services</p>
                    <p>• Church office during business hours</p>
                    <p>• Special event collections</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* How Your Gift Makes a Difference */}
        <div className="mb-20">
          <SectionHeader
            title="How Your Gift Makes a Difference"
            subtitle="See the impact of your generous giving across our various ministries and outreach programs."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">40%</h3>
                <p className="text-gray-600 text-sm">Worship & Ministry Operations</p>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-secondary text-gray-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">25%</h3>
                <p className="text-gray-600 text-sm">Community Outreach Programs</p>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Home className="h-8 w-8" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">20%</h3>
                <p className="text-gray-600 text-sm">Facility Maintenance & Utilities</p>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-secondary text-gray-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">15%</h3>
                <p className="text-gray-600 text-sm">Youth & Education Programs</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tax Information */}
        <div className="bg-gray-50 rounded-2xl p-12 mb-20">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">Tax Deductible Giving</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              CSI Church is a registered 501(c)(3) non-profit organization. All donations are tax-deductible 
              to the full extent allowed by law. You will receive a donation receipt for your records.
            </p>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-3">Important Information</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Tax ID: 12-3456789</li>
                  <li>• Receipts emailed within 24 hours</li>
                  <li>• Annual giving statements in January</li>
                  <li>• Questions? Contact our office</li>
                </ul>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-3">Contribution Guidelines</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Only contributions to the church are deductible</li>
                  <li>• Personal gifts to individuals are not deductible</li>
                  <li>• Keep records of all donations</li>
                  <li>• Consult your tax advisor for questions</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Ways to Give Beyond Money */}
        <div className="text-center">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Other Ways to Give</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Giving isn't just about money. You can also contribute your time, talents, and resources 
            to support our ministry and community.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary text-xl">⏰</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Volunteer Time</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Share your time and skills in our various ministries and programs.
                </p>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-secondary/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-secondary-600 text-xl">🎁</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">In-Kind Donations</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Donate goods and services needed for our ministries and events.
                </p>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  See Needs
                </Button>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary text-xl">💼</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Professional Services</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Offer your professional expertise to support church operations.
                </p>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
