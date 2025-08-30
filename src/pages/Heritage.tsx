import SectionHeader from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export default function Heritage() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="CSI Heritage"
          subtitle="Learn about our rich heritage as part of the Church of South India and our commitment to Christian unity."
        />

        {/* CSI History */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">The Church of South India</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              The Church of South India (CSI) was formed in 1947 through the historic union of Anglican, Methodist, 
              Presbyterian, and Congregational churches. This groundbreaking unity brought together different 
              Christian traditions under one church, making it one of the most significant examples of church 
              union in modern history.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              As a CSI church, we are part of this remarkable legacy of unity in diversity, embracing the rich 
              theological traditions of our founding churches while maintaining our commitment to biblical truth 
              and evangelical fervor.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary text-sm">🕊️</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Unity in Diversity</h4>
                  <p className="text-gray-600">Embracing different traditions while maintaining biblical foundation</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary text-sm">📖</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Biblical Authority</h4>
                  <p className="text-gray-600">Scripture as the ultimate authority for faith and practice</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary text-sm">🌍</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Global Mission</h4>
                  <p className="text-gray-600">Committed to spreading the Gospel throughout South India and beyond</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Church of South India Heritage" 
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <SectionHeader
            title="Our Heritage Timeline"
            subtitle="Key moments in CSI history and our local church journey"
          />
          
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-32 flex-shrink-0">
                <div className="bg-primary text-white px-4 py-2 rounded-lg text-center font-bold">
                  1947
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">CSI Formation</h3>
                <p className="text-gray-600 leading-relaxed">
                  The Church of South India was formed through the union of Anglican, Methodist, Presbyterian, 
                  and Congregational churches, creating the first united church in the Protestant world.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-32 flex-shrink-0">
                <div className="bg-secondary text-gray-900 px-4 py-2 rounded-lg text-center font-bold">
                  1947
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Our Church Founded</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our local congregation was established as part of the newly formed CSI, beginning our journey 
                  as a unified Christian community committed to biblical truth and evangelical mission.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-32 flex-shrink-0">
                <div className="bg-primary text-white px-4 py-2 rounded-lg text-center font-bold">
                  1950s
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Growth and Expansion</h3>
                <p className="text-gray-600 leading-relaxed">
                  During this decade, our church grew significantly, establishing various ministries and 
                  outreach programs that continue to serve our community today.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-32 flex-shrink-0">
                <div className="bg-secondary text-gray-900 px-4 py-2 rounded-lg text-center font-bold">
                  1970s
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Community Impact</h3>
                <p className="text-gray-600 leading-relaxed">
                  We expanded our social service initiatives, establishing educational and healthcare programs 
                  that demonstrated Christ's love in practical ways.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Beliefs */}
        <div className="bg-primary/5 rounded-2xl p-12 mb-20">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-6">Our Core Beliefs</h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              As a CSI church, we hold to the historic Christian faith as expressed in the ecumenical creeds 
              and the Reformed tradition, while embracing the episcopal structure and liturgical richness 
              of Anglican worship.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <CardContent className="text-center p-0">
                  <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl">✝️</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Trinity</h3>
                  <p className="text-gray-600 text-sm">We believe in one God in three persons: Father, Son, and Holy Spirit</p>
                </CardContent>
              </Card>

              <Card className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <CardContent className="text-center p-0">
                  <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl">📖</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Scripture</h3>
                  <p className="text-gray-600 text-sm">The Bible is the inspired Word of God and our ultimate authority</p>
                </CardContent>
              </Card>

              <Card className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <CardContent className="text-center p-0">
                  <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl">💒</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Sacraments</h3>
                  <p className="text-gray-600 text-sm">Baptism and Holy Communion as means of grace ordained by Christ</p>
                </CardContent>
              </Card>

              <Card className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <CardContent className="text-center p-0">
                  <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl">🙏</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Salvation</h3>
                  <p className="text-gray-600 text-sm">Salvation by grace through faith in Jesus Christ alone</p>
                </CardContent>
              </Card>

              <Card className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <CardContent className="text-center p-0">
                  <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl">🌍</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Mission</h3>
                  <p className="text-gray-600 text-sm">Called to proclaim the Gospel and serve the world in Christ's name</p>
                </CardContent>
              </Card>

              <Card className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <CardContent className="text-center p-0">
                  <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl">🤝</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">Unity</h3>
                  <p className="text-gray-600 text-sm">Commitment to Christian unity while maintaining biblical truth</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Learn More */}
        <div className="text-center">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Learn More About CSI</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover more about the Church of South India and our continuing mission to unite Christians 
            in worship, witness, and service.
          </p>
          <Button className="bg-primary text-white hover:bg-primary/90 px-8 py-3 text-lg">
            <ExternalLink className="h-5 w-5 mr-2" />
            Visit CSI Official Website
          </Button>
        </div>
      </div>
    </div>
  );
}
