import HeroSlider from "@/components/HeroSlider";
import SectionHeader from "@/components/SectionHeader";
import InfoCard from "@/components/InfoCard";
import { Clock, Users, Calendar } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div>
      <HeroSlider />
      
      {/* Church Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Experience God's Love"
            subtitle="We are a vibrant community committed to worship, fellowship, and service. Discover your place in God's family with us."
          />
          
          {/* Highlight Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            <InfoCard
              icon={<Clock className="text-primary text-2xl" />}
              title="Service Times"
              description="Join us for worship every Sunday at 9:00 AM for our main service, and 6:00 PM for evening service. Youth fellowship on Fridays at 7:00 PM."
              buttonText="View Full Schedule"
              onButtonClick={() => window.location.href = "/services"}
            />
            
            <InfoCard
              icon={<Users className="text-secondary-600 text-2xl" />}
              title="Our Ministries"
              description="From children's ministry to senior care, we have something for every stage of life. Find your calling and serve with purpose."
              buttonText="Explore Ministries"
              onButtonClick={() => window.location.href = "/ministries"}
            />
            
            <InfoCard
              icon={<Calendar className="text-white text-2xl" />}
              title="Upcoming Event"
              description="Easter Sunday Celebration - April 9, 2024 • 9:00 AM. Special Service & Fellowship. Join us for this special celebration!"
              buttonText="Learn More"
              onButtonClick={() => window.location.href = "/events"}
              variant="primary"
            />
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading font-semibold text-4xl text-gray-900 mb-6">About Our Church</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                For over 75 years, CSI Church has been a beacon of hope and faith in our community. 
                We are committed to spreading God's love through worship, fellowship, and service to others.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our mission is to create a welcoming environment where people can encounter God, 
                grow in their faith, and make a positive impact in the world around them.
              </p>
              
              {/* Mission Points */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary text-sm">❤️</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Worship & Prayer</h4>
                    <p className="text-gray-600">Authentic worship that draws us closer to God</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary text-sm">📚</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Biblical Teaching</h4>
                    <p className="text-gray-600">Grounded in Scripture and relevant to daily life</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary text-sm">🤝</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Community Service</h4>
                    <p className="text-gray-600">Serving our neighbors with compassion and grace</p>
                  </div>
                </div>
              </div>

              <Link href="/about">
                <span className="inline-block bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium cursor-pointer">
                  Learn More About Us
                </span>
              </Link>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Church community fellowship" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-secondary p-6 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="font-heading font-bold text-2xl text-gray-900">75+</div>
                  <div className="text-sm text-gray-700 font-medium">Years of Service</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
