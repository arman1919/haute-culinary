import { motion } from "framer-motion";

interface LogoProps {
  onClick?: () => void;
  className?: string;
}

const Logo = ({ onClick, className = "" }: LogoProps) => {
  return (
    <motion.button
      onClick={onClick}
      className={`group flex items-center gap-3 ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Logo Mark - Abstract 3D Diamond */}
      <div className="relative w-12 h-12">
        {/* Outer glow */}
        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full group-hover:bg-primary/40 transition-all duration-500" />
        
        {/* 3D Diamond shape */}
        <svg
          viewBox="0 0 48 48"
          className="relative w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Back facet - darker */}
          <path
            d="M24 4L44 20L24 44L4 20L24 4Z"
            fill="url(#goldGradientDark)"
            className="opacity-60"
          />
          {/* Front facet - lighter */}
          <path
            d="M24 4L44 20L24 28L4 20L24 4Z"
            fill="url(#goldGradient)"
          />
          {/* Center highlight line */}
          <path
            d="M24 4L24 44"
            stroke="url(#goldGradientLight)"
            strokeWidth="1.5"
            className="opacity-80"
          />
          {/* Left edge */}
          <path
            d="M4 20L24 28"
            stroke="url(#goldGradientLight)"
            strokeWidth="1"
            className="opacity-60"
          />
          {/* Right edge */}
          <path
            d="M44 20L24 28"
            stroke="url(#goldGradientLight)"
            strokeWidth="1"
            className="opacity-60"
          />
          
          <defs>
            <linearGradient id="goldGradient" x1="4" y1="4" x2="44" y2="28" gradientUnits="userSpaceOnUse">
              <stop stopColor="hsl(45, 80%, 60%)" />
              <stop offset="1" stopColor="hsl(43, 74%, 49%)" />
            </linearGradient>
            <linearGradient id="goldGradientDark" x1="4" y1="20" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop stopColor="hsl(38, 70%, 35%)" />
              <stop offset="1" stopColor="hsl(43, 74%, 30%)" />
            </linearGradient>
            <linearGradient id="goldGradientLight" x1="24" y1="4" x2="24" y2="44" gradientUnits="userSpaceOnUse">
              <stop stopColor="hsl(45, 90%, 70%)" />
              <stop offset="1" stopColor="hsl(43, 74%, 49%)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Logo Text */}
      <div className="flex flex-col items-start">
        <span className="font-display text-2xl font-semibold tracking-[0.2em] text-gradient-gold">
          AURUM
        </span>
        <span className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
          Fine Dining
        </span>
      </div>
    </motion.button>
  );
};

export default Logo;
