import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

interface MediaCardProps {
  title: string;
  description: string;
  date: string;
  category: string;
  thumbnail: string;
  onPlay?: () => void;
  className?: string;
}

export default function MediaCard({ 
  title, 
  description, 
  date, 
  category, 
  thumbnail, 
  onPlay,
  className = "" 
}: MediaCardProps) {
  return (
    <Card className={`material-card bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden ${className}`}>
      <img 
        src={thumbnail}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-6">
        <div className="text-sm text-primary font-medium mb-2">{category}</div>
        <h3 className="font-heading font-semibold text-xl text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">{date}</span>
          <Button
            onClick={onPlay}
            variant="ghost"
            size="sm"
            className="text-primary hover:text-primary/80"
          >
            <Play className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
