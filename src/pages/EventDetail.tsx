import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, MapPin, ArrowLeft, Users } from "lucide-react";
import eventsData from "@/data/events.json";

export default function EventDetail() {
  const params = useParams();
  const eventId = params.id;

  const event = eventsData.find(e => e.id === eventId);

  if (!event) {
    return (
      <div className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Calendar className="h-24 w-24 text-gray-300 mx-auto mb-4" />
          <h1 className="font-heading font-bold text-3xl text-gray-900 mb-4">Event Not Found</h1>
          <p className="text-gray-600 mb-8">The event you're looking for doesn't exist or has been removed.</p>
          <Link href="/events">
            <Button className="bg-primary text-white hover:bg-primary/90">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Events
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/events">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Events
            </Button>
          </Link>
        </div>

        {/* Event Header */}
        <Card className="bg-white rounded-xl shadow-lg border border-gray-100 mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-48 flex-shrink-0">
                <div className={`${
                  event.category === 'worship' ? 'bg-primary' : 'bg-secondary'
                } text-white p-6 rounded-lg text-center`}>
                  <div className="font-heading font-bold text-4xl mb-2">
                    {new Date(event.date).getDate().toString().padStart(2, '0')}
                  </div>
                  <div className="font-medium text-lg">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'long' })}
                  </div>
                  <div className="opacity-90">
                    {new Date(event.date).getFullYear()}
                  </div>
                </div>
              </div>

              <div className="flex-1">
                <h1 className="font-heading font-bold text-4xl text-gray-900 mb-4">{event.title}</h1>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">{event.description}</p>
                
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Time</p>
                      <p className="text-gray-600">{event.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Location</p>
                      <p className="text-gray-600">{event.location}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-primary text-white hover:bg-primary/90 px-8 py-3 font-semibold">
                    RSVP Now
                  </Button>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3">
                    Add to Calendar
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Event Details */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="bg-white rounded-xl shadow-lg border border-gray-100">
              <CardContent className="p-8">
                <h2 className="font-heading font-semibold text-2xl text-gray-900 mb-6">Event Details</h2>
                <div className="prose prose-lg max-w-none text-gray-600">
                  {event.category === 'worship' && (
                    <div className="space-y-4">
                      <p>
                        Join us for this special worship service as we come together to celebrate and honor God. 
                        This event promises to be a time of meaningful worship, inspiring messages, and beautiful music.
                      </p>
                      <p>
                        Our worship team has prepared special music for this occasion, and Pastor David will be 
                        delivering a message focused on the theme of celebration and gratitude.
                      </p>
                      <h3 className="font-heading font-semibold text-xl text-gray-900 mt-6 mb-3">What to Expect:</h3>
                      <ul className="space-y-2">
                        <li>• Contemporary and traditional worship music</li>
                        <li>• Inspirational message</li>
                        <li>• Fellowship time after the service</li>
                        <li>• Light refreshments provided</li>
                      </ul>
                    </div>
                  )}

                  {event.category === 'community' && (
                    <div className="space-y-4">
                      <p>
                        This community outreach event is our opportunity to serve our neighbors and share God's love 
                        in practical ways. We believe in being the hands and feet of Jesus in our community.
                      </p>
                      <p>
                        Volunteers will be helping with various activities including food distribution, community service 
                        projects, and connecting with families in our neighborhood.
                      </p>
                      <h3 className="font-heading font-semibold text-xl text-gray-900 mt-6 mb-3">How to Participate:</h3>
                      <ul className="space-y-2">
                        <li>• Sign up to volunteer before the event</li>
                        <li>• Bring donations if specified</li>
                        <li>• Come ready to serve with a joyful heart</li>
                        <li>• Invite friends and family to join</li>
                      </ul>
                    </div>
                  )}

                  {event.category === 'youth' && (
                    <div className="space-y-4">
                      <p>
                        Our youth events are designed to help young people grow in their faith while having fun and 
                        building lasting friendships. This event is open to all teens and young adults.
                      </p>
                      <p>
                        Led by our youth ministry team, these gatherings include games, worship, small group discussions, 
                        and plenty of opportunities to connect with peers.
                      </p>
                      <h3 className="font-heading font-semibold text-xl text-gray-900 mt-6 mb-3">What to Bring:</h3>
                      <ul className="space-y-2">
                        <li>• Your Bible for small group time</li>
                        <li>• Comfortable clothes for activities</li>
                        <li>• A friend (if you'd like!)</li>
                        <li>• An open heart and positive attitude</li>
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            {/* Quick Info */}
            <Card className="bg-primary/5 rounded-xl border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-4">Quick Info</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-gray-900">Category:</span>
                    <span className="text-sm text-gray-600 capitalize">{event.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-gray-900">Open to:</span>
                    <span className="text-sm text-gray-600">All Ages Welcome</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="bg-white rounded-xl shadow-lg border border-gray-100">
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-4">Questions?</h3>
                <p className="text-gray-600 mb-4">
                  If you have any questions about this event, feel free to contact us.
                </p>
                <div className="space-y-2 text-sm">
                  <p><strong>Phone:</strong> (555) 123-4567</p>
                  <p><strong>Email:</strong> events@csichurch.org</p>
                </div>
                <Button variant="outline" className="w-full mt-4 border-primary text-primary hover:bg-primary hover:text-white">
                  Contact Us
                </Button>
              </CardContent>
            </Card>

            {/* Share */}
            <Card className="bg-white rounded-xl shadow-lg border border-gray-100">
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-4">Share This Event</h3>
                <p className="text-gray-600 mb-4">
                  Help us spread the word about this event to your friends and family.
                </p>
                <Button variant="outline" className="w-full border-secondary text-secondary hover:bg-secondary hover:text-white">
                  Share Event
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
