import SectionHeader from "@/components/SectionHeader";
import InfoCard from "@/components/InfoCard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, GraduationCap, Stethoscope, Home, Users, HandHelping } from "lucide-react";

const outreachPrograms = [
  {
    icon: <GraduationCap className="text-2xl" />,
    title: "Education Support",
    description: "Providing scholarships, tutoring, and educational resources to underprivileged children in our community.",
    impact: "150+ students supported annually"
  },
  {
    icon: <Stethoscope className="text-2xl" />,
    title: "Medical Camps",
    description: "Free health checkups, basic medical care, and health education programs for families in need.",
    impact: "500+ people served monthly"
  },
  {
    icon: <Home className="text-2xl" />,
    title: "Disaster Relief",
    description: "Emergency response and recovery assistance during natural disasters and community crises.",
    impact: "24/7 emergency response team"
  },
  {
    icon: <Heart className="text-2xl" />,
    title: "Food Distribution",
    description: "Weekly food packages and hot meals for homeless individuals and struggling families.",
    impact: "1000+ meals served weekly"
  },
  {
    icon: <Users className="text-2xl" />,
    title: "Senior Care",
    description: "Visiting elderly residents, providing companionship, and assisting with daily needs.",
    impact: "50+ seniors visited monthly"
  },
  {
    icon: <HandHelping className="text-2xl" />,
    title: "Skills Training",
    description: "Vocational training programs to help community members develop marketable skills.",
    impact: "200+ people trained yearly"
  }
];

export default function Outreach() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Community Outreach"
          subtitle="We believe in demonstrating Christ's love through practical service to our community and beyond."
        />

        {/* Mission Statement */}
        <div className="bg-primary/5 rounded-2xl p-12 mb-20">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">Our Outreach Mission</h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed italic">
              "Pure and genuine religion in the sight of God the Father means caring for orphans and widows 
              in their distress and refusing to let the world corrupt you." - James 1:27
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We are called to be the hands and feet of Jesus in our community. Through our outreach programs, 
              we aim to address physical, emotional, and spiritual needs while sharing the hope that comes from 
              knowing Christ.
            </p>
          </div>
        </div>

        {/* Outreach Programs */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {outreachPrograms.map((program, index) => (
            <Card key={index} className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  {program.icon}
                </div>
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.description}</p>
                <div className="bg-secondary/10 text-secondary-600 text-sm font-medium px-3 py-1 rounded-full inline-block">
                  {program.impact}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partnership Opportunities */}
        <div className="mb-20">
          <SectionHeader
            title="Partnership Opportunities"
            subtitle="Join us in making a difference through various ways to get involved in our outreach efforts."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">👥</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Volunteer</h3>
                <p className="text-gray-600 text-sm mb-4">Give your time and skills to serve others</p>
                <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Join Team
                </Button>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">💝</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Donate</h3>
                <p className="text-gray-600 text-sm mb-4">Support our programs financially</p>
                <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Give Now
                </Button>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">📦</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Sponsor</h3>
                <p className="text-gray-600 text-sm mb-4">Sponsor specific programs or events</p>
                <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="text-center p-0">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">🤝</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Partner</h3>
                <p className="text-gray-600 text-sm mb-4">Organizational partnerships</p>
                <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Impact Stories */}
        <div className="mb-20">
          <SectionHeader
            title="Stories of Impact"
            subtitle="See how God is working through our outreach programs to transform lives in our community."
          />
          
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4 mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                    alt="Maria's story" 
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Maria's Education Journey</h3>
                    <p className="text-primary font-medium">Education Support Program</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  "Thanks to the scholarship program, I was able to complete my nursing degree. Now I work at the 
                  local hospital and can support my family. I'm so grateful for the church's investment in my future."
                </p>
                <p className="text-sm text-gray-500">— Maria Santos, Scholarship Recipient</p>
              </CardContent>
            </Card>

            <Card className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4 mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                    alt="John's story" 
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Finding Hope Again</h3>
                    <p className="text-primary font-medium">Food Distribution Program</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  "When I lost my job, the church family was there for me. Not only did they provide food for my 
                  family, but they helped me find work again. Their kindness showed me God's love in action."
                </p>
                <p className="text-sm text-gray-500">— John Miller, Community Member</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            God has given each of us gifts and resources to bless others. Join us in serving our community 
            and sharing Christ's love through practical action.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Button className="bg-primary text-white hover:bg-primary/90 px-8 py-3 text-lg">
              Volunteer Today
            </Button>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 text-lg">
              Support Our Mission
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
