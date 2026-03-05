"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  // Pastries & Desserts
  {
    id: 1,
    name: "Assorted Macarons",
    category: "Bakery",
    price: "₹150+",
    tag: "Customizable",
    desc: "Delicate French macarons in seasonal flavors.",
  },
  {
    id: 2,
    name: "Nutella Bomboloni",
    category: "Bakery",
    price: "₹250",
    tag: "Popular",
    desc: "Italian stuffed doughnut oozing with rich Nutella.",
  },
  {
    id: 3,
    name: "Rasmalai Tres Leches",
    category: "Bakery",
    price: "₹350",
    tag: "Indian Fusion",
    desc: "Our signature festive special milk cake.",
  },
  {
    id: 13,
    name: "Korean Cream Cheese Bun",
    category: "Bakery",
    price: "₹280",
    tag: "Trending",
    desc: "Garlicky, sweet, and perfectly golden.",
  },

  // Signature Pasta
  {
    id: 4,
    name: "Rose Pasta",
    category: "Italian",
    price: "₹409",
    tag: "Signature",
    desc: "Creamy pink sauce tossed with farm-fresh veggies.",
  },
  {
    id: 5,
    name: "Al Pesto Pasta",
    category: "Italian",
    price: "₹379",
    tag: "Bestseller",
    desc: "Authentic basil pesto with pine nuts.",
  },
  {
    id: 6,
    name: "Aglio Olio",
    category: "Italian",
    price: "₹379",
    tag: "Classic",
    desc: "Garlic, olive oil, and perfectly al dente spaghetti.",
  },

  // Savory Bites
  {
    id: 7,
    name: "Pollo Al Pesto Pizza",
    category: "Italian",
    price: "₹470",
    tag: "Woodfired",
    desc: "Premium chicken pesto pizza with mozzarella.",
  },
  {
    id: 8,
    name: "Fried Chicken Burger",
    category: "Savory",
    price: "₹350",
    tag: "Hearty",
    desc: "Crispy chicken patty with in-house mayo.",
  },
  {
    id: 9,
    name: "Pesto Veg Sandwich",
    category: "Savory",
    price: "₹250",
    tag: "Vegan Option",
    desc: "Grilled sourdough with pesto and veggies.",
  },

  // Unique Drinks
  {
    id: 10,
    name: "Charcoal Lemonade",
    category: "Beverages",
    price: "₹220",
    tag: "Refreshing",
    desc: "Activated charcoal infused zesty lemonade.",
  },
  {
    id: 11,
    name: "Kacchi Kairi Mojito",
    category: "Beverages",
    price: "₹280",
    tag: "Summer Special",
    desc: "Raw mango bliss crafted to beat the heat.",
  },
  {
    id: 12,
    name: "Mint Tea",
    category: "Beverages",
    price: "₹180",
    tag: "Soothing",
    desc: "Traditional sweet mint tea.",
  },
];

const categories = ["All", "Bakery", "Italian", "Savory", "Beverages"];

export function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredMenu =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 text-[#5c4033] font-medium tracking-wider text-sm uppercase mb-4"
          >
            <span className="w-10 h-[1px] bg-[#5c4033] inline-block"></span>
            Our Offerings
            <span className="w-10 h-[1px] bg-[#5c4033] inline-block"></span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-[#2c2c2c] mb-6"
          >
            Artisanal Menu
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#646464] text-lg"
          >
            From woodfired pizzas to exquisite French pastries, everything is
            crafted fresh in-house daily.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <Button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              variant={activeCategory === cat ? "default" : "outline"}
              className={`rounded-full px-6 transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#5c4033] hover:bg-[#4a332a] text-white"
                  : "border-[#e0d6cd] text-[#5c4033] hover:bg-[#f5ebe1] bg-white"
              }`}
            >
              {cat}
            </Button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredMenu.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="bg-[#FDFBF7] p-6 rounded-2xl border border-[#e0d6cd] hover:shadow-xl hover:border-[#5c4033]/30 transition-all duration-300 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-serif text-[#2c2c2c] group-hover:text-[#5c4033] transition-colors">
                    {item.name}
                  </h3>
                  <span className="font-semibold text-[#8c6b5d] whitespace-nowrap ml-4">
                    {item.price}
                  </span>
                </div>
                <Badge
                  variant="secondary"
                  className="mb-4 bg-[#f5ebe1] text-[#5c4033] hover:bg-[#e0d6cd]"
                >
                  {item.tag}
                </Badge>
                <p className="text-[#646464] text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
