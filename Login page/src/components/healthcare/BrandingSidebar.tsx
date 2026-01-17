import { Shield, Heart, Users, Stethoscope } from "lucide-react";
import HealthcareLogo from "./HealthcareLogo";

const BrandingSidebar = () => {
  const features = [
    { icon: Shield, title: "HIPAA Compliant" },
    { icon: Heart, title: "Patient-Centered" },
    { icon: Users, title: "Team Collaboration" },
    { icon: Stethoscope, title: "Clinical Excellence" },
  ];

  return (
    <div className="h-full w-full bg-primary flex flex-col p-8 lg:p-12">
      {/* Logo */}
      <HealthcareLogo variant="light" size="lg" />

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center py-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-3">
          Empowering
          <br />
          Healthcare Excellence
        </h1>
        <p className="text-lg text-primary-foreground/80 mb-10 max-w-md">
          Your clinical monitoring and EMR platform for modern healthcare.
        </p>

        {/* Features - Simplified */}
        <div className="grid grid-cols-2 gap-3">
          {features.map((feature) => (
            <div 
              key={feature.title}
              className="flex items-center gap-3 p-3 rounded-lg bg-primary-foreground/10"
            >
              <feature.icon size={20} className="text-primary-foreground flex-shrink-0" />
              <span className="text-sm font-medium text-primary-foreground">{feature.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <p className="text-sm text-primary-foreground/60">
        © 2024 MediCare Clinical Portal
      </p>
    </div>
  );
};

export default BrandingSidebar;
