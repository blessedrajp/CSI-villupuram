import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import galleryData from "@/data/gallery.json";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState("all");

  const filteredImages = filter === "all" 
    ? galleryData 
    : galleryData.filter(image => image.category === filter);

  const categories = ["all", "worship", "events", "community", "youth"];

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = selectedImage;
    const maxIndex = filteredImages.length - 1;
    
    if (direction === 'prev') {
      setSelectedImage(currentIndex === 0 ? maxIndex : currentIndex - 1);
    } else {
      setSelectedImage(currentIndex === maxIndex ? 0 : currentIndex + 1);
    }
  };

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Photo Gallery"
          subtitle="Explore moments from our church community - worship services, special events, and fellowship gatherings."
        />

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12 overflow-x-auto">
          <div className="bg-white p-1 rounded-lg shadow-sm border border-gray-200 flex space-x-1 min-w-max">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-md font-medium transition-colors capitalize whitespace-nowrap ${
                  filter === category
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                {category === "all" ? "All Photos" : category}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Gallery Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {filteredImages.map((image, index) => (
            <Card 
              key={image.id} 
              className="material-card break-inside-avoid cursor-pointer overflow-hidden"
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-auto object-cover transition-transform duration-300 hover:scale-105"
                loading="lazy"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1">{image.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{image.description}</p>
                <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded-full capitalize">
                  {image.category}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📷</div>
            <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">No Photos Found</h3>
            <p className="text-gray-600">No photos match the selected category. Try selecting a different filter.</p>
          </div>
        )}

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              >
                <X className="h-8 w-8" />
              </button>
              
              {/* Navigation Buttons */}
              <button
                onClick={() => navigateImage('prev')}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors bg-black bg-opacity-50 rounded-full p-2"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              
              <button
                onClick={() => navigateImage('next')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors bg-black bg-opacity-50 rounded-full p-2"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              
              {/* Image */}
              <img
                src={filteredImages[selectedImage].url}
                alt={filteredImages[selectedImage].title}
                className="max-w-full max-h-full object-contain"
              />
              
              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-4">
                <h3 className="font-semibold text-lg mb-1">{filteredImages[selectedImage].title}</h3>
                <p className="text-gray-300 text-sm">{filteredImages[selectedImage].description}</p>
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-20">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Share Your Photos</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Have photos from church events you'd like to share? We'd love to include them in our gallery!
          </p>
          <Button className="bg-primary text-white hover:bg-primary/90 px-8 py-3 text-lg">
            Submit Photos
          </Button>
        </div>
      </div>
    </div>
  );
}
