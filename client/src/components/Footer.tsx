import { Link } from "wouter";
import { Facebook, Youtube, Music } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Church Info */}
          <div>
            <div className="flex items-center mb-6">
              <span className="font-heading font-bold text-2xl">CSI Church</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              A community of faith, hope, and love, growing together in Christ's grace for over 75 years.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors">
                <Facebook className="h-5 w-5 text-white" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors">
                <Youtube className="h-5 w-5 text-white" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors">
                <Music className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/about"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">About Us</span></Link></li>
              <li><Link href="/services"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Service Times</span></Link></li>
              <li><Link href="/ministries"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Ministries</span></Link></li>
              <li><Link href="/events"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Events</span></Link></li>
              <li><Link href="/sermons"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Sermons</span></Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Resources</h4>
            <ul className="space-y-3">
              <li><Link href="/giving"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Online Giving</span></Link></li>
              <li><Link href="/contact"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Prayer Requests</span></Link></li>
              <li><Link href="/leadership"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Leadership</span></Link></li>
              <li><Link href="/heritage"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Heritage</span></Link></li>
              <li><Link href="/contact"><span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Contact</span></Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Contact Info</h4>
            <div className="space-y-3">
              <p className="text-gray-300 flex items-start space-x-2">
                <span>📍</span>
                <span>123 Church Street<br/>Springfield, ST 12345</span>
              </p>
              <p className="text-gray-300 flex items-center space-x-2">
                <span>📞</span>
                <span>(555) 123-4567</span>
              </p>
              <p className="text-gray-300 flex items-center space-x-2">
                <span>✉️</span>
                <span>info@csichurch.org</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; 2024 CSI Church. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
              <div className="bg-gray-800 px-3 py-1 rounded text-xs text-gray-300">
                CSI Certified
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
