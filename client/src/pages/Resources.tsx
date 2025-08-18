import SectionHeader from "@/components/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, BookOpen, Headphones, Video } from "lucide-react";
import resourcesData from "@/data/resources.json";

const iconMap = {
  "pdf": <FileText className="text-red-500" />,
  "audio": <Headphones className="text-blue-500" />,
  "video": <Video className="text-green-500" />,
  "book": <BookOpen className="text-purple-500" />
};

export default function Resources() {
  const categories = ["all", "sermons", "studies", "books", "forms", "guides"];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Church Resources"
          subtitle="Access study materials, forms, guides, and other helpful resources for your spiritual journey."
        />

        {/* Resource Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <Card className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <CardContent className="text-center p-0">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">Study Guides</h3>
              <p className="text-gray-600 mb-6">
                Bible study guides, discussion questions, and spiritual growth materials for individuals and groups.
              </p>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                Browse Studies
              </Button>
            </CardContent>
          </Card>

          <Card className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <CardContent className="text-center p-0">
              <div className="bg-secondary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">Reading Materials</h3>
              <p className="text-gray-600 mb-6">
                Recommended books, devotionals, and reading plans to deepen your understanding of faith.
              </p>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                View Library
              </Button>
            </CardContent>
          </Card>

          <Card className="material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <CardContent className="text-center p-0">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Video className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-gray-900 mb-4">Media Resources</h3>
              <p className="text-gray-600 mb-6">
                Video teachings, audio sermons, and multimedia content for learning and spiritual growth.
              </p>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                Watch & Listen
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Downloadable Resources */}
        <div className="mb-20">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-8 text-center">Download Resources</h2>
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 bg-gray-50 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h3 className="font-heading font-semibold text-xl text-gray-900">Available Downloads</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors capitalize"
                    >
                      {category === "all" ? "All Resources" : category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="divide-y divide-gray-100">
              {resourcesData.map((resource) => (
                <div key={resource.id} className="p-6 hover:bg-gray-25 transition-colors">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      {iconMap[resource.type as keyof typeof iconMap]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-heading font-semibold text-lg text-gray-900 mb-1">{resource.title}</h4>
                      <p className="text-gray-600 mb-2">{resource.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <span className="capitalize">{resource.category}</span>
                        <span>•</span>
                        <span>{resource.size}</span>
                        <span>•</span>
                        <span>Updated {resource.updatedAt}</span>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <Button
                        onClick={() => window.open(resource.downloadUrl, '_blank')}
                        variant="outline"
                        size="sm"
                        className="border-primary text-primary hover:bg-primary hover:text-white"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Study Plans */}
        <div className="mb-20">
          <SectionHeader
            title="Recommended Study Plans"
            subtitle="Structured reading and study plans to guide your spiritual growth."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="p-0">
                <div className="bg-primary text-white p-4 rounded-lg mb-4 text-center">
                  <h3 className="font-heading font-semibold text-lg">30 Days</h3>
                </div>
                <h4 className="font-heading font-semibold text-lg text-gray-900 mb-2">New Believer's Journey</h4>
                <p className="text-gray-600 text-sm mb-4">
                  A 30-day study plan designed for new Christians to establish foundational faith principles.
                </p>
                <Button className="w-full bg-primary text-white hover:bg-primary/90">
                  Start Plan
                </Button>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="p-0">
                <div className="bg-secondary text-gray-900 p-4 rounded-lg mb-4 text-center">
                  <h3 className="font-heading font-semibold text-lg">60 Days</h3>
                </div>
                <h4 className="font-heading font-semibold text-lg text-gray-900 mb-2">Growing Deeper</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Intermediate study for those wanting to deepen their understanding of biblical teachings.
                </p>
                <Button className="w-full bg-primary text-white hover:bg-primary/90">
                  Start Plan
                </Button>
              </CardContent>
            </Card>

            <Card className="material-card bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <CardContent className="p-0">
                <div className="bg-primary text-white p-4 rounded-lg mb-4 text-center">
                  <h3 className="font-heading font-semibold text-lg">90 Days</h3>
                </div>
                <h4 className="font-heading font-semibold text-lg text-gray-900 mb-2">Leadership Development</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Advanced study for those called to leadership roles within the church and community.
                </p>
                <Button className="w-full bg-primary text-white hover:bg-primary/90">
                  Start Plan
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Help & Support */}
        <div className="bg-primary/5 rounded-2xl p-12 text-center">
          <h2 className="font-heading font-semibold text-3xl text-gray-900 mb-4">Need Help Finding Resources?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Our team is here to help you find the right materials for your spiritual journey. 
            Don't hesitate to reach out for personalized recommendations.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Button className="bg-primary text-white hover:bg-primary/90 px-8 py-3 text-lg">
              Contact Library Team
            </Button>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 text-lg">
              Request Resource
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
