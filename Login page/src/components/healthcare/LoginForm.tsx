import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", { email, rememberMe });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
      {/* Email Input - Large touch target */}
      <div className="space-y-2.5">
        <Label htmlFor="email" className="text-base sm:text-sm font-medium text-foreground">
          Email Address
        </Label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
            <Mail size={22} />
          </div>
          <input
            id="email"
            type="email"
            placeholder="you@healthcare.org"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex h-14 sm:h-12 w-full rounded-xl border border-input bg-background pl-12 pr-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
            required
            autoComplete="email"
          />
        </div>
      </div>

      {/* Password Input - Large touch target with bigger toggle */}
      <div className="space-y-2.5">
        <Label htmlFor="password" className="text-base sm:text-sm font-medium text-foreground">
          Password
        </Label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
            <Lock size={22} />
          </div>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="flex h-14 sm:h-12 w-full rounded-xl border border-input bg-background pl-12 pr-14 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
            required
            autoComplete="current-password"
          />
          {/* Large touch target for show/hide toggle - 48px minimum */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg p-2.5 min-w-[48px] min-h-[48px] flex items-center justify-center active:bg-muted"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
          </button>
        </div>
      </div>

      {/* Remember Me - Large checkbox touch target */}
      <div className="flex items-center justify-between gap-4 py-1">
        <button
          type="button"
          onClick={() => setRememberMe(!rememberMe)}
          className="flex items-center gap-3 p-2 -ml-2 rounded-lg active:bg-muted transition-colors min-h-[48px]"
        >
          <div 
            className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
              rememberMe 
                ? 'bg-primary border-primary' 
                : 'border-input bg-background'
            }`}
          >
            {rememberMe && (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-primary-foreground">
                <path d="M11.5 4L5.5 10L2.5 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
          <span className="text-base sm:text-sm font-medium text-muted-foreground">
            Remember me
          </span>
        </button>
        <a 
          href="#" 
          className="text-base sm:text-sm font-medium text-primary hover:text-primary/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg px-3 py-2 min-h-[48px] flex items-center active:bg-secondary"
        >
          Forgot password?
        </a>
      </div>

      {/* Submit Button - Solid color, no gradient */}
      <Button 
        type="submit" 
        className="w-full h-14 sm:h-12 text-lg sm:text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-xl active:scale-[0.98]"
      >
        Sign In
        <ArrowRight size={20} className="ml-2" />
      </Button>

      {/* Help Text - Larger tap target for link */}
      <p className="text-center text-base sm:text-sm text-muted-foreground py-2">
        Need access?{" "}
        <a 
          href="#" 
          className="font-medium text-primary hover:text-primary/80 transition-colors px-1 py-2 rounded-lg inline-block active:bg-secondary"
        >
          Contact your administrator
        </a>
      </p>
    </form>
  );
};

export default LoginForm;
