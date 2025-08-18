import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import MediaCard from "@/components/MediaCard";
import sermonsData from "@/data/sermons.json";

export default function Sermons() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = ["all", "sunday", "youth", "special"];

  const filteredSermons = activeCategory === "all" 
    ? sermonsData 
    : sermonsData.filter(sermon => sermon.category.toLowerCase() === activeCategory);

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Recent Sermons"
          subtitle="Listen to our recent messages and grow in your faith journey."
        />

        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1 rounded-lg shadow-sm border border-gray-200">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-md font-medium transition-colors capitalize ${
                  activeCategory === category
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                {category === "all" ? "All Sermons" : category}
              </button>
            ))}
          </div>
        </div>

        {/* Sermons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSermons.map((sermon) => (
            <MediaCard
              key={sermon.id}
              title={sermon.title}
              description={sermon.description}
              date={sermon.date}
              category={sermon.category}
              thumbnail={sermon.thumbnailUrl}
              onPlay={() => {
                if (sermon.videoUrl) {
                  window.open(sermon.videoUrl, '_blank');
                }
              }}
            />
          ))}
        </div>

        {filteredSermons.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎙️</div>
            <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">No Sermons Found</h3>
            <p className="text-gray-600">No sermons match the selected category. Try selecting a different filter.</p>
          </div>
        )}

        {/* Additional Resources */}
        <div className="mt-20 bg-gray-50 rounded-2xl p-12">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">Grow in Your Faith</h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Our sermons are just one way to grow spiritually. Explore other resources to deepen your 
              understanding of God's Word and strengthen your relationship with Jesus.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📖</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Bible Study</h3>
                <p className="text-gray-600">Join our weekly Bible study groups for deeper discussion</p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📚</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Study Materials</h3>
                <p className="text-gray-600">Access study guides and resources for personal reflection</p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎧</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Podcast</h3>
                <p className="text-gray-600">Listen to sermons and teachings on your favorite podcast app</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium">
            View All Sermons
          </button>
        </div>
      </div>
    </div>
  );
}
