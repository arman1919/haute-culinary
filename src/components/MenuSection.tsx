import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import dishSalmon from "@/assets/dish-salmon.jpg";
import dishWagyu from "@/assets/dish-wagyu.jpg";
import dishDessert from "@/assets/dish-dessert.jpg";

const menuItems = [
  {
    name: "Atlantic Salmon",
    description: "Pan-seared salmon with asparagus, champagne beurre blanc, and caviar pearls",
    price: "$68",
    image: dishSalmon,
    category: "Seafood",
  },
  {
    name: "Wagyu A5 Ribeye",
    description: "Japanese Wagyu, truffle butter, roasted bone marrow, and aged balsamic",
    price: "$185",
    image: dishWagyu,
    category: "Signature",
  },
  {
    name: "Chocolate Opus",
    description: "Valrhona chocolate, 24k gold leaf, passion fruit coulis, and edible flowers",
    price: "$38",
    image: dishDessert,
    category: "Dessert",
  },
];

const MenuSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" className="py-32 bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="font-body text-primary tracking-[0.3em] uppercase text-sm">
            The Menu
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">
            Culinary{" "}
            <span className="text-gradient-gold">Masterpieces</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            Each dish is a testament to our commitment to excellence, 
            crafted with the world's finest ingredients.
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative bg-card rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-500 shadow-elegant hover:shadow-gold-glow">
                {/* Image Container */}
                <div className="relative h-72 overflow-hidden">
                  <motion.img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  
                  {/* Category tag */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary/20 backdrop-blur-md text-primary text-sm font-body rounded-full border border-primary/30">
                      {item.category}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="absolute top-4 right-4">
                    <span className="font-display text-2xl text-gradient-gold">
                      {item.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Hover effect - gold line */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <button className="font-body text-lg text-primary border-b-2 border-primary pb-1 hover:text-gold-light hover:border-gold-light transition-colors">
            View Full Menu →
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
