import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Utensils, Wine, Users, Sparkles } from "lucide-react";

const experiences = [
  {
    icon: Utensils,
    title: "Private Dining",
    description: "Exclusive rooms for intimate gatherings with personalized menus and dedicated service.",
  },
  {
    icon: Wine,
    title: "Wine Cellar",
    description: "Over 3,000 labels from the world's finest vineyards, curated by our master sommelier.",
  },
  {
    icon: Users,
    title: "Chef's Table",
    description: "An immersive journey where our executive chef crafts a bespoke tasting experience.",
  },
  {
    icon: Sparkles,
    title: "Events & Celebrations",
    description: "Transform your special moments into extraordinary memories with our event planning.",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 bg-charcoal relative overflow-hidden">
      {/* 3D Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 border border-primary/10 rounded-full" />
      <div className="absolute top-40 right-40 w-40 h-40 border border-primary/20 rounded-full" />
      <div className="absolute bottom-20 left-10 w-32 h-32 border border-primary/5 rounded-full" />

      <div className="container mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="font-body text-primary tracking-[0.3em] uppercase text-sm">
            The Experience
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">
            Beyond{" "}
            <span className="text-gradient-gold">Dining</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover a world where every detail is crafted to perfection, 
            creating moments that transcend the ordinary.
          </p>
        </motion.div>

        {/* Experience Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative p-8 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-gold-glow overflow-hidden">
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative w-16 h-16 mb-6"
                >
                  {/* Icon background glow */}
                  <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full group-hover:bg-primary/40 transition-all" />
                  
                  {/* Icon container */}
                  <div className="relative w-full h-full rounded-xl bg-gradient-gold flex items-center justify-center shadow-3d">
                    <exp.icon className="w-7 h-7 text-charcoal-dark" />
                  </div>
                </motion.div>

                {/* Content */}
                <h3 className="font-display text-2xl text-foreground mb-3 group-hover:text-primary transition-colors relative">
                  {exp.title}
                </h3>
                <p className="font-body text-lg text-muted-foreground leading-relaxed relative">
                  {exp.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-primary/20 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-20 h-20 border-b border-l border-primary/20 rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-20 text-center"
        >
          <blockquote className="font-display text-2xl md:text-3xl italic text-foreground/80 max-w-3xl mx-auto">
            "Dining at Aurum is not just a meal, it's a symphony of flavors that 
            speaks to the soul."
          </blockquote>
          <p className="font-body text-primary mt-4 tracking-wide">
            — The Culinary Times
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
