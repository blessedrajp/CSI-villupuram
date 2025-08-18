import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

interface InfoCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  buttonText?: string;
  onButtonClick?: () => void;
  variant?: 'default' | 'primary' | 'secondary';
  className?: string;
}

export default function InfoCard({ 
  icon, 
  title, 
  description, 
  buttonText, 
  onButtonClick,
  variant = 'default',
  className = ""
}: InfoCardProps) {
  const variantClasses = {
    default: "bg-white border border-gray-100",
    primary: "bg-gradient-to-br from-primary to-primary/80 text-white",
    secondary: "bg-gradient-to-br from-secondary to-secondary/80 text-gray-900"
  };

  return (
    <Card className={`material-card p-8 rounded-xl shadow-lg ${variantClasses[variant]} ${className}`}>
      <CardContent className="text-center p-0">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
          variant === 'primary' 
            ? 'bg-white bg-opacity-20' 
            : variant === 'secondary'
            ? 'bg-gray-900 bg-opacity-10'
            : 'bg-primary/10'
        }`}>
          {icon}
        </div>
        <h3 className="font-heading font-semibold text-xl mb-4">{title}</h3>
        <p className={`mb-6 ${
          variant === 'primary' 
            ? 'text-white/90' 
            : variant === 'secondary'
            ? 'text-gray-800'
            : 'text-gray-600'
        }`}>
          {description}
        </p>
        {buttonText && onButtonClick && (
          <Button
            onClick={onButtonClick}
            variant={variant === 'primary' ? 'secondary' : 'ghost'}
            className={variant === 'primary' 
              ? 'bg-white text-primary hover:bg-gray-100' 
              : 'text-primary hover:text-primary/80'
            }
          >
            {buttonText}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
