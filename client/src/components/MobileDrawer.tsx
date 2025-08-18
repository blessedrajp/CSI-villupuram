import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Ministries", href: "/ministries" },
  { name: "Events", href: "/events" },
  { name: "Sermons", href: "/sermons" },
  { name: "Leadership", href: "/leadership" },
  { name: "Heritage", href: "/heritage" },
  { name: "Contact", href: "/contact" },
];

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div 
        className="drawer-overlay fixed inset-0 bg-black bg-opacity-50" 
        onClick={onClose}
      />
      <div className={`
        fixed right-0 top-0 h-full w-3/4 max-w-sm bg-white shadow-xl 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <span className="font-heading font-bold text-xl text-primary">CSI Church</span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClose}
              className="text-gray-600 hover:text-gray-800"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>
          <nav className="space-y-6">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <span 
                  className="block text-gray-700 hover:text-primary transition-colors font-medium text-lg cursor-pointer"
                  onClick={onClose}
                >
                  {item.name}
                </span>
              </Link>
            ))}
            <Link href="/live">
              <Button 
                className="w-full bg-primary text-white hover:bg-primary/90 font-medium mt-6"
                onClick={onClose}
              >
                Watch Live
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
