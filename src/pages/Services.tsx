import SectionHeader from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import servicesData from "@/data/services.json";

export default function Services() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Service Times"
          subtitle="Join us for worship, fellowship, and spiritual growth throughout the week."
        />

        {/* Services Table */}
        <Card className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-gray-900">Day</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-900">Service</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-900">Time</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-900">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {servicesData.map((service, index) => (
                  <tr key={index} className={index % 2 === 1 ? 'bg-gray-25' : ''}>
                    <td className="px-6 py-4 font-medium text-gray-900">{service.day}</td>
                    <td className="px-6 py-4 text-gray-700">{service.name}</td>
                    <td className="px-6 py-4 text-gray-700">{service.time}</td>
                    <td className="px-6 py-4 text-gray-600">{service.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Additional Service Info */}
        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <CardContent className="text-center p-0">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-primary text-2xl">👨‍👩‍👧‍👦</span>
              </div>
              <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">Family Friendly</h3>
              <p className="text-gray-600">
                All our services welcome families with children. We provide nursery care and children's programs 
                during Sunday morning service.
              </p>
            </CardContent>
          </Card>

          <Card className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <CardContent className="text-center p-0">
              <div className="bg-secondary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-secondary-600 text-2xl">🎵</span>
              </div>
              <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">Inspiring Worship</h3>
              <p className="text-gray-600">
                Experience meaningful worship through contemporary and traditional music, led by our talented 
                worship team and choir.
              </p>
            </CardContent>
          </Card>

          <Card className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <CardContent className="text-center p-0">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-primary text-2xl">🤝</span>
              </div>
              <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">Warm Fellowship</h3>
              <p className="text-gray-600">
                Connect with our welcoming community before and after services. Join us for coffee and 
                fellowship in our community hall.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* What to Expect */}
        <div className="mt-20 bg-gray-50 rounded-2xl p-12">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-8 text-center">What to Expect</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">First-Time Visitors</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start space-x-3">
                  <span className="text-primary mt-1">•</span>
                  <span>Arrive 15 minutes early for parking and seating</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary mt-1">•</span>
                  <span>Dress comfortably - we welcome all styles</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary mt-1">•</span>
                  <span>Visit our welcome center for information and a small gift</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary mt-1">•</span>
                  <span>Feel free to participate as much or as little as you're comfortable</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">Service Elements</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start space-x-3">
                  <span className="text-primary mt-1">•</span>
                  <span>Worship music (20-25 minutes)</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary mt-1">•</span>
                  <span>Biblical message (30-35 minutes)</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary mt-1">•</span>
                  <span>Prayer and communion (monthly)</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary mt-1">•</span>
                  <span>Fellowship time after service</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
