import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote, Video } from "lucide-react";

const testimonies = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Church Member",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    testimony: "Coming to CSI Church has transformed my life completely. I found not just a place to worship, but a family that truly cares. The love and support I've received here during difficult times has shown me God's faithfulness in ways I never imagined.",
    category: "Life Transformation",
    videoUrl: null
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Youth Leader",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    testimony: "I grew up in this church, but it wasn't until I was in college that I truly understood what it meant to have a personal relationship with Jesus. The youth ministry here guided me through my struggles and helped me discover my calling to serve others.",
    category: "Faith Journey",
    videoUrl: "https://www.youtube.com/watch?v=example"
  },
  {
    id: 3,
    name: "David Thompson",
    role: "Business Owner",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    testimony: "When my business was failing and I was on the verge of bankruptcy, the church community rallied around my family. Their prayers, encouragement, and practical support helped us through the darkest time. God used this church to restore not just my business, but my faith.",
    category: "God's Provision",
    videoUrl: null
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Single Mother",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    testimony: "As a single mom, I often felt overwhelmed and alone. This church became my extended family. The children's ministry took such good care of my daughter, and the women's group provided me with friendships and spiritual mentorship that changed my life.",
    category: "Community Support",
    videoUrl: "https://www.youtube.com/watch?v=example2"
  },
  {
    id: 5,
    name: "Robert Wilson",
    role: "Retired Teacher",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    testimony: "After retiring, I thought my days of making a difference were over. But CSI Church showed me that God still had plans for me. Through the senior ministry and outreach programs, I've found new purpose in serving others and sharing my experience.",
    category: "Purpose in Life",
    videoUrl: null
  },
  {
    id: 6,
    name: "Lisa Anderson",
    role: "Healthcare Worker",
    image: "https://images.unsplash.com/photo-1543269664-76bc2b12d09d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    testimony: "Working in healthcare during the pandemic was incredibly challenging. The prayers and support from my church family gave me strength to continue serving others. Their care packages and encouraging messages reminded me that I wasn't fighting this battle alone.",
    category: "Strength in Trials",
    videoUrl: "https://www.youtube.com/watch?v=example3"
  }
];

export default function Testimonies() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [filter, setFilter] = useState("all");

  const categories = ["all", "Life Transformation", "Faith Journey", "God's Provision", "Community Support", "Purpose in Life", "Strength in Trials"];

  const filteredTestimonies = filter === "all" 
    ? testimonies 
    : testimonies.filter(testimony => testimony.category === filter);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % filteredTestimonies.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + filteredTestimonies.length) % filteredTestimonies.length);
  };

  const currentTestimony = filteredTestimonies[currentSlide];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Life Stories"
          subtitle="Hear how God is working in the lives of our church family members and community."
        />

        {/* Filter Categories */}
        <div className="flex justify-center mb-12 overflow-x-auto">
          <div className="bg-white p-1 rounded-lg shadow-sm border border-gray-200 flex space-x-1 min-w-max">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setFilter(category);
                  setCurrentSlide(0);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-colors whitespace-nowrap text-sm ${
                  filter === category
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                {category === "all" ? "All Stories" : category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Testimony Slider */}
        {filteredTestimonies.length > 0 && (
          <div className="mb-20">
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 p-12 rounded-2xl border-primary/20">
              <CardContent className="text-center p-0">
                <Quote className="h-12 w-12 text-primary mx-auto mb-6" />
                <blockquote className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed italic max-w-4xl mx-auto">
                  "{currentTestimony.testimony}"
                </blockquote>
                <div className="flex items-center justify-center space-x-4 mb-8">
                  <img 
                    src={currentTestimony.image} 
                    alt={currentTestimony.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <h4 className="font-heading font-semibold text-lg text-gray-900">{currentTestimony.name}</h4>
                    <p className="text-primary font-medium">{currentTestimony.role}</p>
                    <p className="text-sm text-gray-600">{currentTestimony.category}</p>
                  </div>
                  {currentTestimony.videoUrl && (
                    <Button
                      onClick={() => window.open(currentTestimony.videoUrl!, '_blank')}
                      variant="outline"
                      size="sm"
                      className="border-primary text-primary hover:bg-primary hover:text-white"
                    >
                      <Video className="h-4 w-4 mr-2" />
                      Watch Video
                    </Button>
                  )}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-center space-x-4">
                  <Button
                    onClick={prevSlide}
                    variant="outline"
                    size="sm"
                    className="border-primary text-primary hover:bg-primary hover:text-white"
                    disabled={filteredTestimonies.length <= 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex space-x-2">
                    {filteredTestimonies.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentSlide ? 'bg-primary' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  
                  <Button
                    onClick={nextSlide}
                    variant="outline"
                    size="sm"
                    className="border-primary text-primary hover:bg-primary hover:text-white"
                    disabled={filteredTestimonies.length <= 1}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* All Testimonies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredTestimonies.map((testimony) => (
            <Card key={testimony.id} className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="p-0">
                <div className="flex items-center space-x-4 mb-4">
                  <img 
                    src={testimony.image} 
                    alt={testimony.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-heading font-semibold text-lg text-gray-900">{testimony.name}</h3>
                    <p className="text-primary font-medium text-sm">{testimony.role}</p>
                  </div>
                  {testimony.videoUrl && (
                    <Button
                      onClick={() => window.open(testimony.videoUrl!, '_blank')}
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:text-primary/80"
                    >
                      <Video className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  "{testimony.testimony.length > 150 ? testimony.testimony.substring(0, 150) + '...' : testimony.testimony}"
                </p>
                <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                  {testimony.category}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTestimonies.length === 0 && (
          <div className="text-center py-20">
            <Quote className="h-24 w-24 text-gray-300 mx-auto mb-4" />
            <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">No Stories Found</h3>
            <p className="text-gray-600">No testimonies match the selected category. Try selecting a different filter.</p>
          </div>
        )}

        {/* Share Your Story */}
        <div className="bg-primary/5 rounded-2xl p-12 text-center">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Share Your Story</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Has God worked in your life through our church community? We'd love to hear your story 
            and how it might encourage others in their faith journey.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Button className="bg-primary text-white hover:bg-primary/90 px-8 py-3 text-lg">
              Submit Your Testimony
            </Button>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 text-lg">
              Request Prayer
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
