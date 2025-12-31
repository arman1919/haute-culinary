import { motion } from "framer-motion";
import { forwardRef } from "react";
import { Button } from "./ui/button";
import { ChevronDown } from "lucide-react";
import heroPlate from "@/assets/hero-plate.jpg";
import berries from "@/assets/berries.jpg";
import fork from "@/assets/fork.jpg";
interface HeroSectionProps {
  onExploreClick: () => void;
}
const HeroSection = forwardRef<HTMLElement, HeroSectionProps>(({
  onExploreClick
}, ref) => {
  return <section ref={ref} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
        {/* Dark textured background */}
        <div className="absolute inset-0 bg-charcoal-dark">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-charcoal via-charcoal-dark to-charcoal-dark opacity-80" />
        </div>

        {/* Floating decorative elements - scattered around */}
        {/* Top left berries */}
        <motion.div initial={{
      opacity: 0,
      x: -50,
      y: -50
    }} animate={{
      opacity: 1,
      x: 0,
      y: 0
    }} transition={{
      duration: 1,
      delay: 0.5
    }} className="absolute top-16 left-8 md:top-24 md:left-16 w-20 h-20 md:w-32 md:h-32 z-10">
          <motion.img src={berries} alt="" className="w-full h-full object-cover rounded-full opacity-70" animate={{
        y: [0, -10, 0],
        rotate: [0, 5, 0]
      }} transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut"
      }} />
        </motion.div>

        {/* Top right small berries */}
        <motion.div initial={{
      opacity: 0,
      scale: 0
    }} animate={{
      opacity: 0.6,
      scale: 1
    }} transition={{
      duration: 0.8,
      delay: 0.8
    }} className="absolute top-32 right-12 md:top-40 md:right-24 w-12 h-12 md:w-20 md:h-20 z-10">
          <motion.img src={berries} alt="" className="w-full h-full object-cover rounded-full" animate={{
        y: [0, 8, 0]
      }} transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1
      }} />
        </motion.div>

        {/* Fork on the right */}
        <motion.div initial={{
      opacity: 0,
      x: 100,
      rotate: 45
    }} animate={{
      opacity: 0.8,
      x: 0,
      rotate: 35
    }} transition={{
      duration: 1.2,
      delay: 0.7
    }} className="absolute top-1/3 right-4 md:right-16 lg:right-32 w-24 md:w-40 lg:w-48 z-10 hidden sm:block">
          <motion.img src={fork} alt="" className="w-full h-auto drop-shadow-2xl" animate={{
        rotate: [35, 40, 35],
        y: [0, -5, 0]
      }} transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }} />
        </motion.div>

        {/* Bottom left scattered berries */}
        <motion.div initial={{
      opacity: 0,
      y: 50
    }} animate={{
      opacity: 0.5,
      y: 0
    }} transition={{
      duration: 1,
      delay: 1
    }} className="absolute bottom-32 left-8 md:bottom-40 md:left-20 w-16 h-16 md:w-24 md:h-24 z-10">
          <motion.img src={berries} alt="" className="w-full h-full object-cover rounded-full" animate={{
        scale: [1, 1.1, 1]
      }} transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }} />
        </motion.div>

        {/* Gold floating particles */}
        {[...Array(6)].map((_, i) => <motion.div key={i} className="absolute w-2 h-2 md:w-3 md:h-3 bg-primary rounded-full" style={{
      top: `${20 + Math.random() * 60}%`,
      left: `${10 + Math.random() * 80}%`
    }} initial={{
      opacity: 0,
      scale: 0
    }} animate={{
      opacity: [0.3, 0.7, 0.3],
      scale: [1, 1.5, 1],
      y: [0, -20, 0]
    }} transition={{
      duration: 3 + Math.random() * 2,
      repeat: Infinity,
      delay: i * 0.3
    }} />)}

        {/* Main content container */}
        <div className="container relative z-20 px-4 md:px-6 pt-20 md:pt-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
            
            {/* Left side - Text content */}
            <div className="order-2 lg:order-1 text-center lg:text-left">
              {/* Tagline */}
              <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.3,
            duration: 0.8
          }} className="font-body text-base md:text-lg lg:text-xl text-primary tracking-[0.2em] md:tracking-[0.3em] uppercase mb-4 md:mb-6">
                An Exquisite Journey
              </motion.p>

              {/* Main Heading */}
              <motion.h1 initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.5,
            duration: 0.8
          }} className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium leading-[1.1] mb-6 md:mb-8">
                
                <span className="text-gradient-gold">Luxury</span>
                <br />
                <span className="text-foreground">Meets </span>
                <span className="italic text-foreground/90">Flavor</span>
              </motion.h1>

              {/* Description */}
              <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.7,
            duration: 0.8
          }} className="font-body text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 md:mb-10 leading-relaxed">
                Experience culinary artistry at its finest. Each dish is a masterpiece, 
                crafted with passion and presented with elegance.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.9,
            duration: 0.8
          }} className="flex-col gap-4 lg:justify-start flex items-start justify-center sm:flex sm:flex-row">
                <Button variant="gold" size="lg" onClick={() => {
              document.querySelector("#contact")?.scrollIntoView({
                behavior: "smooth"
              });
            }} className="text-base md:text-lg px-8 md:px-10">
                  Reserve Your Table
                </Button>
                <Button variant="elegant" size="lg" onClick={onExploreClick} className="text-base md:text-lg px-8 md:px-10">
                  Explore Menu
                </Button>
              </motion.div>
            </div>

            {/* Right side - Main plate image */}
            <div className="order-1 lg:order-2 relative flex items-center justify-center">
              <motion.div initial={{
            opacity: 0,
            scale: 0.8,
            rotate: -10
          }} animate={{
            opacity: 1,
            scale: 1,
            rotate: 0
          }} transition={{
            duration: 1.2,
            ease: "easeOut"
          }} className="relative">
                {/* Outer glow ring */}
                <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full scale-110" />
                
                {/* Animated glow */}
                <motion.div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl" animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.4, 0.2]
            }} transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }} />

                {/* Main plate image */}
                <motion.div className="relative" animate={{
              y: [-8, 8, -8],
              rotate: [0, 2, 0]
            }} transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}>
                  <img src={heroPlate} alt="Gourmet fig and berry dish" className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px] xl:w-[500px] xl:h-[500px] object-cover rounded-full shadow-3d" />
                  
                  {/* Gold ring around plate */}
                  <div className="absolute inset-0 rounded-full border-2 border-primary/30" />
                  <div className="absolute inset-2 rounded-full border border-primary/10" />
                </motion.div>

                {/* Floating accent elements around the plate */}
                <motion.div animate={{
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.3, 1]
            }} transition={{
              duration: 3,
              repeat: Infinity
            }} className="absolute -top-4 -right-4 w-6 h-6 md:w-8 md:h-8 bg-primary rounded-full blur-sm" />
                <motion.div animate={{
              opacity: [0.5, 1, 0.5],
              scale: [1.2, 1, 1.2]
            }} transition={{
              duration: 4,
              repeat: Infinity,
              delay: 1
            }} className="absolute -bottom-6 -left-6 w-4 h-4 md:w-6 md:h-6 bg-gold-light rounded-full blur-sm" />
                <motion.div animate={{
              opacity: [0.3, 0.6, 0.3]
            }} transition={{
              duration: 3.5,
              repeat: Infinity,
              delay: 0.5
            }} className="absolute top-1/4 -left-8 w-3 h-3 md:w-4 md:h-4 bg-primary rounded-full blur-sm" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.button initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      delay: 1.5,
      duration: 0.8
    }} onClick={onExploreClick} className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors z-30">
          
          <motion.div animate={{
        y: [0, 8, 0]
      }} transition={{
        duration: 1.5,
        repeat: Infinity
      }}>
            <ChevronDown size={20} className="md:w-6 md:h-6 my-0" />
          </motion.div>
        </motion.button>

        {/* Decorative circles */}
        <div className="absolute top-20 left-4 md:left-10 w-24 h-24 md:w-32 md:h-32 border border-primary/10 rounded-full hidden sm:block" />
        <div className="absolute bottom-24 md:bottom-32 right-1/4 w-16 h-16 md:w-20 md:h-20 border border-primary/5 rounded-full" />
      </section>;
});
HeroSection.displayName = "HeroSection";
export default HeroSection;