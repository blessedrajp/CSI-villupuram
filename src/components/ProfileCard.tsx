import { Card, CardContent } from "@/components/ui/card";

interface ProfileCardProps {
  name: string;
  role: string;
  image: string;
  description?: string;
  className?: string;
}

export default function ProfileCard({ name, role, image, description, className = "" }: ProfileCardProps) {
  return (
    <Card className={`material-card bg-white p-8 rounded-xl shadow-lg border border-gray-100 ${className}`}>
      <CardContent className="text-center p-0">
        <img 
          src={image} 
          alt={name}
          className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
        />
        <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">{name}</h3>
        <p className="text-primary font-medium mb-4">{role}</p>
        {description && (
          <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
