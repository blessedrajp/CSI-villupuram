import SectionHeader from "@/components/SectionHeader";
import InfoCard from "@/components/InfoCard";
import ministriesData from "@/data/ministries.json";
import { Baby, Users, Heart, Wrench, User, Gamepad2 } from "lucide-react";

const iconMap = {
  "child_care": <Baby className="text-2xl" />,
  "groups": <Users className="text-2xl" />,
  "people": <Users className="text-2xl" />,
  "favorite": <Heart className="text-2xl" />,
  "handyman": <Wrench className="text-2xl" />,
  "elderly": <User className="text-2xl" />,
  "sports": <Gamepad2 className="text-2xl" />,
};

export default function Ministries() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Our Ministries"
          subtitle="We offer a variety of ministries to help you grow in faith and serve others at every stage of life."
        />

        {/* Ministry Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {ministriesData.map((ministry, index) => (
            <InfoCard
              key={index}
              icon={iconMap[ministry.icon as keyof typeof iconMap]}
              title={ministry.name}
              description={ministry.description}
              buttonText="Learn More"
              onButtonClick={() => {}}
            />
          ))}
        </div>

        {/* Get Involved Section */}
        <div className="bg-primary/5 rounded-2xl p-12">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">Ready to Get Involved?</h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              God has given each of us unique gifts and talents to serve His kingdom. Whether you're new to faith 
              or have been walking with Jesus for years, there's a place for you to make a difference.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤲</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Discover Your Gifts</h3>
                <p className="text-gray-600">Take our spiritual gifts assessment to find where you can serve best</p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">👥</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Connect With Others</h3>
                <p className="text-gray-600">Join a ministry team and build meaningful relationships</p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💫</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Make an Impact</h3>
                <p className="text-gray-600">Use your talents to serve God and bless others in your community</p>
              </div>
            </div>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium">
                Join a Ministry
              </button>
              <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-white transition-colors font-medium">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
