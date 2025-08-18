import SectionHeader from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="About CSI Church"
          subtitle="Learn about our history, mission, and the people who make our church family special."
        />

        {/* Main About Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">Our Story</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 1947, CSI Church began as a small congregation with a big vision - to create a place where 
              people from all walks of life could come together to worship, grow, and serve. Over the decades, 
              we have remained steadfast in our commitment to biblical teaching and community service.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Today, we are a thriving community of believers who are passionate about making a difference in our 
              neighborhood and beyond. Our doors are open to everyone, regardless of background, and we believe 
              that together we can make a positive impact in the world.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                  75+
                </div>
                <span className="text-lg font-medium text-gray-900">Years of faithful service to our community</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-secondary text-gray-900 w-12 h-12 rounded-full flex items-center justify-center font-bold">
                  500+
                </div>
                <span className="text-lg font-medium text-gray-900">Active members and growing</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                  12
                </div>
                <span className="text-lg font-medium text-gray-900">Different ministries serving all ages</span>
              </div>
            </div>
          </div>
          
          <div>
            <img 
              src="https://images.unsplash.com/photo-1438032005730-c779502df39b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Church sanctuary during worship" 
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
        </div>

        {/* Mission Statement */}
        <div className="bg-primary/5 rounded-2xl p-12 mb-20">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">Our Mission</h2>
            <p className="text-xl text-gray-700 leading-relaxed italic mb-8">
              "To create a loving, welcoming community where people can encounter Jesus Christ, 
              grow in their faith, and be equipped to serve God and others with joy and purpose."
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🙏</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Worship</h3>
                <p className="text-gray-600">Honoring God through authentic praise and prayer</p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📖</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Learn</h3>
                <p className="text-gray-600">Growing in knowledge and understanding of God's Word</p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">❤️</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Serve</h3>
                <p className="text-gray-600">Demonstrating Christ's love through acts of service</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pastor's Welcome */}
        <div className="bg-white rounded-2xl shadow-lg p-12 mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" 
                alt="Pastor David Thompson" 
                className="w-80 h-80 rounded-full mx-auto lg:mx-0 object-cover shadow-lg"
              />
            </div>
            <div>
              <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">A Welcome from Pastor David</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                "Welcome to CSI Church! Whether you're visiting for the first time or have been part of our family 
                for years, I want you to know that you are loved and valued here. Our church is more than a building - 
                it's a community of people who are on a journey of faith together."
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                "I invite you to explore what it means to be part of our church family. Come as you are, 
                and discover how God wants to work in your life and through you to bless others."
              </p>
              <div className="space-y-2">
                <p className="font-semibold text-gray-900 text-lg">Pastor David Thompson</p>
                <p className="text-primary font-medium">Senior Pastor</p>
                <p className="text-gray-600">15 years serving CSI Church</p>
              </div>
            </div>
          </div>
        </div>

        {/* Church Timeline */}
        <div>
          <SectionHeader
            title="Our Journey"
            subtitle="Key milestones in our church's history"
          />
          
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-32 flex-shrink-0">
                <div className="bg-primary text-white px-4 py-2 rounded-lg text-center font-bold">
                  1947
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Church Founded</h3>
                <p className="text-gray-600 leading-relaxed">
                  CSI Church was established with 25 founding members who shared a vision of creating 
                  a welcoming community centered on Christ's love.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-32 flex-shrink-0">
                <div className="bg-secondary text-gray-900 px-4 py-2 rounded-lg text-center font-bold">
                  1963
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">New Sanctuary Built</h3>
                <p className="text-gray-600 leading-relaxed">
                  As our congregation grew, we built our current sanctuary to accommodate our expanding 
                  church family and provide a beautiful space for worship.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-32 flex-shrink-0">
                <div className="bg-primary text-white px-4 py-2 rounded-lg text-center font-bold">
                  1985
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Community Outreach Begins</h3>
                <p className="text-gray-600 leading-relaxed">
                  We launched our first community outreach programs, including food distribution 
                  and support for local families in need.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-32 flex-shrink-0">
                <div className="bg-secondary text-gray-900 px-4 py-2 rounded-lg text-center font-bold">
                  2009
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Pastor David Arrives</h3>
                <p className="text-gray-600 leading-relaxed">
                  Pastor David Thompson joined our church family, bringing fresh vision and 
                  energy to our ministries and community outreach efforts.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-32 flex-shrink-0">
                <div className="bg-primary text-white px-4 py-2 rounded-lg text-center font-bold">
                  2020
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Digital Ministry Launch</h3>
                <p className="text-gray-600 leading-relaxed">
                  We embraced technology to continue serving our community during challenging times, 
                  launching online services and digital ministry programs.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Ready to Join Our Family?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            We would love to welcome you to CSI Church. Come and see what God is doing in our community.
          </p>
          <Button className="bg-primary text-white hover:bg-primary/90 px-8 py-3 text-lg">
            Plan Your Visit
          </Button>
        </div>
      </div>
    </div>
  );
}
