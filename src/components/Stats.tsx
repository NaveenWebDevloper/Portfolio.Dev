import React from "react";
import { motion } from "framer-motion";

interface StatItem {
  value: string;
  label: string;
  description: string;
}

const stats: StatItem[] = [
  {
    value: "3+",
    label: "Years Experience",
    description: "Developing robust full-stack software architectures using the MERN stack.",
  },
  {
    value: "15+",
    label: "Projects Done",
    description: "Successfully shipping high-quality digital products and database integrations.",
  },
  {
    value: "100%",
    label: "Success Rate",
    description: "Maintaining a standard of code excellence, performance, and communication.",
  },
];

export const Stats: React.FC = () => {
  return (
    <section id="stats" className="bg-bg py-24 md:py-36 border-t border-stroke select-none relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-sky-900/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 lg:gap-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col items-center md:items-start text-center md:text-left border-l-0 md:border-l border-stroke/50 md:pl-8 lg:pl-10 first:border-0 first:pl-0"
            >
              {/* Big metric value */}
              <div className="text-7xl md:text-8xl lg:text-9xl font-display font-semibold tracking-tighter text-text-primary mb-4 tabular-nums">
                <span className="bg-gradient-to-b from-text-primary to-text-primary/70 bg-clip-text text-transparent">
                  {stat.value}
                </span>
              </div>
              
              {/* Label */}
              <h3 className="text-xs uppercase tracking-[0.25em] font-bold text-muted mb-3">
                {stat.label}
              </h3>
              
              {/* Description */}
              <p className="text-sm font-light text-muted leading-relaxed max-w-[280px]">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
