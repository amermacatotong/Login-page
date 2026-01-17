import { Activity } from "lucide-react";

interface HealthcareLogoProps {
  variant?: "default" | "light";
  size?: "sm" | "md" | "lg";
}

const HealthcareLogo = ({ variant = "default", size = "md" }: HealthcareLogoProps) => {
  const sizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  };

  const iconSizes = {
    sm: 20,
    md: 28,
    lg: 36,
  };

  const textColor = variant === "light" ? "text-white" : "text-foreground";
  const iconColor = variant === "light" ? "text-white" : "text-primary";

  return (
    <div className="flex items-center gap-2.5">
      <div className={`p-2 rounded-xl ${variant === "light" ? "bg-primary-foreground/20" : "bg-primary"}`}>
        <Activity 
          size={iconSizes[size]} 
          className={variant === "light" ? "text-primary-foreground" : "text-primary-foreground"}
          strokeWidth={2.5}
        />
      </div>
      <div className="flex flex-col">
        <span className={`font-bold tracking-tight ${sizeClasses[size]} ${textColor}`}>
          MediCare
        </span>
        <span className={`text-xs font-medium tracking-wide uppercase ${variant === "light" ? "text-white/80" : "text-muted-foreground"}`}>
          Clinical Portal
        </span>
      </div>
    </div>
  );
};

export default HealthcareLogo;
