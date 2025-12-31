import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import restaurantInterior from "@/assets/restaurant-interior.jpg";
const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px"
  });
  return <section id="about" className="relative overflow-hidden bg-primary-foreground py-[40px]">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={isInView ? {
          opacity: 1,
          x: 0
        } : {}} transition={{
          duration: 0.8,
          ease: "easeOut"
        }} className="relative order-2 lg:order-1">
            {/* 3D Frame effect */}
            <div className="relative">
              {/* Gold frame border */}
              <div className="absolute -inset-4 border border-primary/30 rounded-lg" />
              <div className="absolute -inset-8 border border-primary/10 rounded-lg" />
              
              {/* Glow */}
              <div className="absolute inset-0 bg-primary/10 blur-3xl" />
              
              <motion.img src={restaurantInterior} alt="Aurum restaurant interior with candlelit tables" className="relative w-full h-auto rounded-lg shadow-3d" whileHover={{
              scale: 1.02
            }} transition={{
              duration: 0.5
            }} />
              
              {/* Stats overlay */}
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={isInView ? {
              opacity: 1,
              y: 0
            } : {}} transition={{
              delay: 0.5,
              duration: 0.6
            }} className="absolute -bottom-10 -right-10 bg-card/90 backdrop-blur-xl p-6 rounded-lg border border-primary/20 shadow-elegant">
                <div className="text-center">
                  <span className="font-display text-4xl text-gradient-gold">15+</span>
                  <p className="font-body text-muted-foreground mt-1">Years of Excellence</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div initial={{
          opacity: 0,
          x: 50
        }} animate={isInView ? {
          opacity: 1,
          x: 0
        } : {}} transition={{
          duration: 0.8,
          ease: "easeOut",
          delay: 0.2
        }} className="order-1 lg:order-2">
            <motion.span initial={{
            opacity: 0
          }} animate={isInView ? {
            opacity: 1
          } : {}} transition={{
            delay: 0.3
          }} className="font-body text-primary tracking-[0.3em] uppercase text-sm">
              Our Story
            </motion.span>
            
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-4 mb-8 leading-tight">
              A Legacy of{" "}
              <span className="text-gradient-gold">Culinary</span>
              <br />
              Excellence
            </h2>

            <div className="space-y-6 font-body text-lg text-muted-foreground leading-relaxed">
              <p>
                Since 2009, Aurum has been the pinnacle of fine dining, where every 
                meal becomes an unforgettable experience. Our name, derived from the 
                Latin word for gold, reflects our commitment to the highest standards 
                of culinary art.
              </p>
              <p>
                Under the guidance of our award-winning Executive Chef, we transform 
                the finest ingredients into masterpieces that delight all senses. 
                Each dish tells a story of tradition, innovation, and passion.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              {[{
              number: "3",
              label: "Michelin Stars"
            }, {
              number: "50+",
              label: "Awards Won"
            }, {
              number: "100K",
              label: "Happy Guests"
            }].map((stat, index) => <motion.div key={stat.label} initial={{
              opacity: 0,
              y: 20
            }} animate={isInView ? {
              opacity: 1,
              y: 0
            } : {}} transition={{
              delay: 0.5 + index * 0.1,
              duration: 0.5
            }} className="text-center p-4 border border-border/50 rounded-lg bg-secondary/30">
                  <span className="font-display text-3xl md:text-4xl text-gradient-gold">
                    {stat.number}
                  </span>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </motion.div>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default AboutSection;