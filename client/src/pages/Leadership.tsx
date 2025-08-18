import SectionHeader from "@/components/SectionHeader";
import ProfileCard from "@/components/ProfileCard";
import leadershipData from "@/data/leadership.json";

export default function Leadership() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Our Leadership"
          subtitle="Meet the dedicated leaders who guide our church community with wisdom and compassion."
        />

        {/* Leadership Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {leadershipData.map((leader) => (
            <ProfileCard
              key={leader.id}
              name={leader.name}
              role={leader.role}
              image={leader.image}
              description={leader.bio}
            />
          ))}
        </div>

        {/* Leadership Philosophy */}
        <div className="bg-primary/5 rounded-2xl p-12 mb-20">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">Our Leadership Philosophy</h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              We believe in servant leadership - leading by example, serving others, and following Christ's model 
              of humility and love. Our leadership team is committed to shepherding our congregation with care, 
              wisdom, and biblical integrity.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🛡️</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Biblical Foundation</h3>
                <p className="text-gray-600">All our decisions and direction are grounded in Scripture</p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">❤️</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Servant Hearts</h3>
                <p className="text-gray-600">We lead by serving others and putting their needs first</p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Collaborative Spirit</h3>
                <p className="text-gray-600">We work together as a team, valuing each person's contribution</p>
              </div>
            </div>
          </div>
        </div>

        {/* Board of Directors */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Board of Directors</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our board provides governance and oversight, ensuring our church operates with integrity 
              and stays true to our mission and values.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">John Smith</h3>
              <p className="text-primary font-medium mb-2">Board Chairman</p>
              <p className="text-sm text-gray-600">15 years of service</p>
            </div>
            <div className="text-center bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Sarah Wilson</h3>
              <p className="text-primary font-medium mb-2">Secretary</p>
              <p className="text-sm text-gray-600">8 years of service</p>
            </div>
            <div className="text-center bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Robert Garcia</h3>
              <p className="text-primary font-medium mb-2">Treasurer</p>
              <p className="text-sm text-gray-600">12 years of service</p>
            </div>
            <div className="text-center bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Emily Davis</h3>
              <p className="text-primary font-medium mb-2">Board Member</p>
              <p className="text-sm text-gray-600">6 years of service</p>
            </div>
          </div>
        </div>

        {/* Contact Leadership */}
        <div className="text-center">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Connect With Our Leaders</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Our leadership team is here to serve you. If you have questions, need prayer, or want to get involved, 
            don't hesitate to reach out.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium">
              Schedule a Meeting
            </button>
            <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary hover:text-white transition-colors font-medium">
              Prayer Request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
