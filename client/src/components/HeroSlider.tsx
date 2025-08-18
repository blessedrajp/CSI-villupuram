import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1438032005730-c779502df39b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
    title: "Welcome to CSI Church",
    subtitle: "A community of faith, hope, and love. Join us as we grow together in Christ's grace.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
    title: "Experience God's Love",
    subtitle: "Discover your place in God's family through worship, fellowship, and service.",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
    title: "Growing Together in Faith",
    subtitle: "Join our vibrant community as we learn, serve, and worship together.",
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const currentSlideData = slides[currentSlide];

  return (
    <section className="relative h-[600px] lg:h-[700px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000" 
        style={{ backgroundImage: `url(${currentSlideData.image})` }}
      />
      <div className="hero-gradient absolute inset-0" />
      
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-white mb-6 leading-tight">
            {currentSlideData.title}
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto leading-relaxed">
            {currentSlideData.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <Button className="bg-secondary text-gray-900 hover:bg-secondary/90 px-8 py-4 rounded-lg font-semibold text-lg">
                Join Us Sunday
              </Button>
            </Link>
            <Link href="/live">
              <Button 
                variant="outline" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary text-lg"
              >
                Watch Live
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Hero Navigation Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-opacity ${
              index === currentSlide ? 'bg-white opacity-100' : 'bg-white opacity-50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
