import { Shield } from "lucide-react";
import HealthcareLogo from "@/components/healthcare/HealthcareLogo";
import LoginForm from "@/components/healthcare/LoginForm";
import BrandingSidebar from "@/components/healthcare/BrandingSidebar";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Branding Sidebar - Hidden on mobile, visible on lg+ */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%]">
        <BrandingSidebar />
      </div>

      {/* Login Form Section */}
      <div className="flex-1 flex flex-col min-h-screen lg:min-h-0 gradient-hero">
        {/* Mobile Header - Compact for more form space */}
        <header className="lg:hidden px-5 pt-6 pb-4">
          <HealthcareLogo size="md" />
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-end sm:items-center justify-center px-5 pb-6 sm:p-8 lg:p-12">
          <div className="w-full max-w-md">
            {/* Card Container - Simple shadow */}
            <div className="bg-card rounded-2xl shadow-elevated p-5 sm:p-8 border border-border/50">
              {/* Header - Larger text for readability */}
              <div className="text-center mb-6 sm:mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                  Welcome Back
                </h1>
                <p className="text-base sm:text-sm text-muted-foreground">
                  Sign in to access your clinical dashboard
                </p>
              </div>

              {/* Login Form */}
              <LoginForm />
            </div>

            {/* Security Badge - More visible */}
            <div className="mt-5 flex items-center justify-center gap-2.5 text-base sm:text-sm text-muted-foreground">
              <Shield size={18} className="text-success" />
              <span>Protected by enterprise-grade security</span>
            </div>
          </div>
        </main>

        {/* Footer - Larger tap targets */}
        <footer className="px-5 pb-6 pt-2 text-center lg:hidden">
          <p className="text-sm text-muted-foreground">
            © 2024 MediCare Clinical Portal
          </p>
          <div className="mt-3 flex items-center justify-center gap-2">
            <a href="#" className="text-sm text-primary hover:underline px-3 py-2 min-h-[44px] flex items-center active:bg-secondary rounded-lg">Privacy</a>
            <span className="text-muted-foreground/50">•</span>
            <a href="#" className="text-sm text-primary hover:underline px-3 py-2 min-h-[44px] flex items-center active:bg-secondary rounded-lg">Terms</a>
            <span className="text-muted-foreground/50">•</span>
            <a href="#" className="text-sm text-primary hover:underline px-3 py-2 min-h-[44px] flex items-center active:bg-secondary rounded-lg">Support</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
