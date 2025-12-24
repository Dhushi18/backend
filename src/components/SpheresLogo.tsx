import { cn } from "@/lib/utils";

interface SpheresLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

const SpheresLogo = ({ className, size = "md", showText = true }: SpheresLogoProps) => {
  const sizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className={cn("relative", sizes[size])}>
        {/* Outer ring with glow */}
        <div className="absolute inset-0 rounded-full border-2 border-primary/60 animate-pulse-glow" />
        
        {/* Inner sphere */}
        <div className="absolute inset-1.5 rounded-full bg-gradient-to-br from-primary to-primary/60 shadow-lg shadow-primary/40" />
        
        {/* Highlight */}
        <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-white/60" />
      </div>
      
      {showText && (
        <span className={cn("font-nunito font-bold tracking-tight text-foreground", textSizes[size])}>
          Spheres<span className="text-primary">tech</span>
        </span>
      )}
    </div>
  );
};

export default SpheresLogo;
