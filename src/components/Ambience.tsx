"use client";

import { motion } from "framer-motion";

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80",
    className: "col-span-12 md:col-span-8 row-span-2 h-[400px] md:h-full",
    alt: "Cafe Interior Ambience",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80",
    className: "col-span-6 md:col-span-4 h-[250px] md:h-[300px]",
    alt: "Coffee Art",
  },
  {
    src: "https://images.unsplash.com/photo-1508424757105-b6d5ad9329d0?auto=format&fit=crop&q=80",
    className: "col-span-6 md:col-span-4 h-[250px] md:h-[300px]",
    alt: "Bakery Pastries",
  },
  {
    src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80",
    className: "col-span-12 md:col-span-6 h-[250px] md:h-[300px]",
    alt: "Rustic Pizza Dining",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80",
    className: "col-span-12 md:col-span-6 h-[250px] md:h-[300px]",
    alt: "Cafe Ambience",
  },
  {
    src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80",
    className: "col-span-12 h-[250px] md:h-[400px]",
    alt: "Coffee Beans",
  },
];

export function Ambience() {
  return (
    <section id="about" className="py-24 bg-[#FDFBF7]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-[#5c4033] font-medium tracking-wider text-sm uppercase mb-4"
            >
              <span className="w-10 h-[1px] bg-[#5c4033] inline-block"></span>
              The Vibe
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif text-[#2c2c2c]"
            >
              Cozy Atmosphere meets Old-World Charm
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#646464] text-lg max-w-md"
          >
            Step inside our cozy patisserie. A sanctuary of warmth, designed
            with French-inspired elegance, ideal for gatherings or spending a
            quiet afternoon with customized coffee.
          </motion.p>
        </div>

        <div className="grid grid-cols-12 gap-4 auto-rows-[250px] md:auto-rows-[auto]">
          {gallery.map((image, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
              key={index}
              className={`${image.className} rounded-3xl overflow-hidden group relative isolate focus-within:z-10`}
            >
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500 z-10 pointer-events-none" />
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
