import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Link } from "wouter";
import eventsData from "@/data/events.json";

export default function Events() {
  const [filter, setFilter] = useState("all");

  const filteredEvents = filter === "all" 
    ? eventsData 
    : eventsData.filter(event => event.category.toLowerCase() === filter);

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Upcoming Events"
          subtitle="Join us for special events, fellowship opportunities, and community gatherings."
        />

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1 rounded-lg shadow-sm border border-gray-200">
            <button 
              onClick={() => setFilter("all")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                filter === "all" 
                  ? "bg-primary text-white" 
                  : "text-gray-600 hover:text-primary"
              }`}
            >
              All Events
            </button>
            <button 
              onClick={() => setFilter("worship")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                filter === "worship" 
                  ? "bg-primary text-white" 
                  : "text-gray-600 hover:text-primary"
              }`}
            >
              Worship
            </button>
            <button 
              onClick={() => setFilter("community")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                filter === "community" 
                  ? "bg-primary text-white" 
                  : "text-gray-600 hover:text-primary"
              }`}
            >
              Community
            </button>
            <button 
              onClick={() => setFilter("youth")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                filter === "youth" 
                  ? "bg-primary text-white" 
                  : "text-gray-600 hover:text-primary"
              }`}
            >
              Youth
            </button>
          </div>
        </div>

        {/* Events List */}
        <div className="space-y-6">
          {filteredEvents.map((event) => (
            <Card key={event.id} className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="flex flex-col md:flex-row gap-6 p-0">
                <div className="md:w-48 flex-shrink-0">
                  <div className={`${
                    event.category === 'worship' ? 'bg-primary' : 'bg-secondary'
                  } text-white p-4 rounded-lg text-center`}>
                    <div className="font-heading font-bold text-3xl">
                      {new Date(event.date).getDate().toString().padStart(2, '0')}
                    </div>
                    <div className="font-medium">
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'long' })}
                    </div>
                    <div className="text-sm opacity-90">
                      {new Date(event.date).getFullYear()}
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-2xl text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {event.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {event.category}
                    </span>
                  </div>
                  <div className="flex space-x-4">
                    <Link href={`/events/${event.id}`}>
                      <Button className="bg-primary text-white hover:bg-primary/90 font-medium">
                        Learn More
                      </Button>
                    </Link>
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      RSVP
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-20">
            <Calendar className="h-24 w-24 text-gray-300 mx-auto mb-4" />
            <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">No Events Found</h3>
            <p className="text-gray-600">No events match the selected filter. Try selecting a different category.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-20">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Never Miss an Event</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Stay updated on all our upcoming events and special programs. Sign up for our newsletter 
            or follow us on social media.
          </p>
          <Button className="bg-primary text-white hover:bg-primary/90 px-8 py-3 text-lg">
            Subscribe to Updates
          </Button>
        </div>
      </div>
    </div>
  );
}
