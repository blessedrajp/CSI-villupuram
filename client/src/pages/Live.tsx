import SectionHeader from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Calendar, Users, MessageCircle } from "lucide-react";
import useCountdown from "@/hooks/useCountdown";

export default function Live() {
  // Calculate next Sunday at 9:00 AM
  const getNextSunday = () => {
    const now = new Date();
    const nextSunday = new Date();
    const daysUntilSunday = (7 - now.getDay()) % 7;
    
    if (daysUntilSunday === 0 && now.getHours() < 9) {
      // If it's Sunday before 9 AM, use today
      nextSunday.setHours(9, 0, 0, 0);
    } else {
      // Otherwise, get next Sunday
      nextSunday.setDate(now.getDate() + (daysUntilSunday || 7));
      nextSunday.setHours(9, 0, 0, 0);
    }
    
    return nextSunday;
  };

  const nextServiceDate = getNextSunday();
  const { days, hours, minutes, seconds } = useCountdown(nextServiceDate);

  const isLive = days === 0 && hours === 0 && minutes <= 30;

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Watch Live"
          subtitle="Join us online for worship, teaching, and fellowship. Experience church from anywhere."
        />

        {/* Live Stream Section */}
        <div className="mb-20">
          <Card className="bg-black rounded-xl overflow-hidden shadow-lg">
            <div className="aspect-video relative">
              {isLive ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/40">
                  <div className="text-center text-white">
                    <div className="bg-red-600 px-4 py-2 rounded-full inline-block mb-4">
                      <span className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        <span className="font-bold">LIVE NOW</span>
                      </span>
                    </div>
                    <h2 className="font-heading font-bold text-3xl mb-4">Sunday Morning Worship</h2>
                    <Button className="bg-white text-primary hover:bg-gray-100 px-8 py-3 text-lg">
                      <Play className="h-5 w-5 mr-2" />
                      Join Live Stream
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                  <div className="text-center text-white">
                    <Play className="h-24 w-24 mx-auto mb-6 text-gray-400" />
                    <h2 className="font-heading font-bold text-3xl mb-4">Stream Currently Offline</h2>
                    <p className="text-gray-300 mb-6">Join us for our next live service</p>
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 text-lg">
                      Watch Previous Service
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Countdown to Next Service */}
        <div className="mb-20">
          <Card className="bg-primary/5 rounded-xl border-primary/20">
            <CardContent className="p-12 text-center">
              <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Next Live Service</h2>
              <p className="text-xl text-gray-600 mb-8">
                Sunday Morning Worship • {nextServiceDate.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })} at 9:00 AM
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-md mx-auto mb-8">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="font-heading font-bold text-2xl text-primary">{days}</div>
                  <div className="text-sm text-gray-600">Days</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="font-heading font-bold text-2xl text-primary">{hours}</div>
                  <div className="text-sm text-gray-600">Hours</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="font-heading font-bold text-2xl text-primary">{minutes}</div>
                  <div className="text-sm text-gray-600">Minutes</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="font-heading font-bold text-2xl text-primary">{seconds}</div>
                  <div className="text-sm text-gray-600">Seconds</div>
                </div>
              </div>

              <Button className="bg-primary text-white hover:bg-primary/90 px-8 py-3 text-lg">
                <Calendar className="h-5 w-5 mr-2" />
                Add to Calendar
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Viewing Options */}
        <div className="mb-20">
          <SectionHeader
            title="How to Watch"
            subtitle="Multiple ways to join us online for worship and fellowship."
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-red-600 text-2xl">📺</span>
                </div>
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">YouTube Live</h3>
                <p className="text-gray-600 mb-6">
                  Watch on our YouTube channel with live chat and community interaction.
                </p>
                <Button className="bg-red-600 text-white hover:bg-red-700 w-full">
                  Watch on YouTube
                </Button>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-blue-600 text-2xl">📘</span>
                </div>
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">Facebook Live</h3>
                <p className="text-gray-600 mb-6">
                  Join us on Facebook for live streaming with comments and reactions.
                </p>
                <Button className="bg-blue-600 text-white hover:bg-blue-700 w-full">
                  Watch on Facebook
                </Button>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-primary text-2xl">🌐</span>
                </div>
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">Church Website</h3>
                <p className="text-gray-600 mb-6">
                  Watch directly on our website with the best streaming quality.
                </p>
                <Button className="bg-primary text-white hover:bg-primary/90 w-full">
                  Watch Here
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Live Features */}
        <div className="mb-20">
          <SectionHeader
            title="Interactive Features"
            subtitle="Engage with our online worship experience through various interactive elements."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Live Chat</h3>
                <p className="text-gray-600 text-sm">Connect with other viewers during the service</p>
              </CardContent>
            </Card>

            <Card className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-secondary text-gray-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">🙏</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Prayer Requests</h3>
                <p className="text-gray-600 text-sm">Submit prayer requests during the service</p>
              </CardContent>
            </Card>

            <Card className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">💝</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Online Giving</h3>
                <p className="text-gray-600 text-sm">Contribute to offerings during the service</p>
              </CardContent>
            </Card>

            <Card className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-secondary text-gray-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Connection Cards</h3>
                <p className="text-gray-600 text-sm">Fill out digital connection cards for follow-up</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Service Schedule */}
        <div className="bg-gray-50 rounded-2xl p-12">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">Weekly Service Schedule</h2>
            <p className="text-xl text-gray-600 mb-8">
              Join us online for all our weekly services and special events.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Sunday Morning</h3>
                <p className="text-primary font-medium mb-1">9:00 AM - 10:30 AM</p>
                <p className="text-gray-600 text-sm">Main worship service with communion</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Sunday Evening</h3>
                <p className="text-primary font-medium mb-1">6:00 PM - 7:15 PM</p>
                <p className="text-gray-600 text-sm">Contemporary service and prayer</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Wednesday Night</h3>
                <p className="text-primary font-medium mb-1">7:00 PM - 8:00 PM</p>
                <p className="text-gray-600 text-sm">Bible study and prayer meeting</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
