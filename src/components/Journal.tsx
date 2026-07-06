import React from "react";
import { motion } from "framer-motion";

interface JournalEntry {
  id: number;
  title: string;
  readTime: string;
  date: string;
  imageUrl: string;
}

const entries: JournalEntry[] = [
  {
    id: 1,
    title: "Minimalism in Code: Building Lightweight Foundations",
    readTime: "5 min read",
    date: "Oct 12, 2025",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 2,
    title: "The Aesthetics of Motion: Creating Emotion Through Timing",
    readTime: "8 min read",
    date: "Nov 04, 2025",
    imageUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 3,
    title: "Designing for the Next Web: Spatial & Sensory UIs",
    readTime: "6 min read",
    date: "Dec 18, 2025",
    imageUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 4,
    title: "Building Cohesive Systems: The Nuances Which Matter",
    readTime: "7 min read",
    date: "Jan 22, 2026",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80",
  },
];

export const Journal: React.FC = () => {
  return (
    <section id="journal" className="bg-bg py-20 md:py-32 select-none">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6"
        >
          <div className="max-w-xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
                Journal
              </span>
            </div>

            {/* Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary tracking-tight leading-tight mb-4">
              Recent <span className="font-display italic font-semibold">thoughts</span>
            </h2>

            {/* Subtext */}
            <p className="text-sm md:text-base text-muted max-w-md font-light leading-relaxed">
              A collection of written insights, covering design systems, engineering, and creative philosophies.
            </p>
          </div>

          {/* Desktop "View all" Button */}
          <button className="hidden md:inline-flex group relative items-center justify-center rounded-full text-xs uppercase tracking-widest font-semibold transition-transform duration-300 hover:scale-105">
            <span className="absolute -inset-[1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
            <span className="relative flex items-center gap-2 px-6 py-3 bg-bg border border-stroke rounded-full text-text-primary group-hover:border-transparent transition-all">
              View all articles
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-xs">
                →
              </span>
            </span>
          </button>
        </motion.div>

        {/* Journal Entries List */}
        <div className="flex flex-col gap-5">
          {entries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-surface/30 hover:bg-surface border border-stroke rounded-[32px] sm:rounded-full transition-all duration-300 group cursor-pointer"
            >
              {/* Left Side: Thumbnail & Title */}
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto text-center sm:text-left">
                {/* Image Wrap */}
                <div className="w-14 h-14 rounded-full overflow-hidden border border-stroke shrink-0 relative">
                  <div className="absolute inset-0 bg-black/10 z-10" />
                  <img
                    src={entry.imageUrl}
                    alt={entry.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                {/* Title */}
                <div>
                  <h3 className="text-base sm:text-lg font-light text-text-primary/90 group-hover:text-text-primary transition-colors tracking-tight">
                    {entry.title}
                  </h3>
                  {/* Mobile-only info tag */}
                  <span className="text-[10px] text-muted uppercase tracking-wider sm:hidden block mt-1.5 font-medium">
                    {entry.date} &bull; {entry.readTime}
                  </span>
                </div>
              </div>

              {/* Right Side: Read Time, Date & Arrow (Desktop) */}
              <div className="hidden sm:flex items-center gap-8 text-right pr-6">
                <span className="text-xs text-muted uppercase tracking-wider font-medium">{entry.readTime}</span>
                <span className="text-xs text-muted font-light">{entry.date}</span>
                <div className="w-8 h-8 rounded-full bg-stroke/30 flex items-center justify-center border border-white/5 group-hover:bg-text-primary group-hover:border-transparent transition-all duration-300">
                  <span className="text-muted group-hover:text-bg group-hover:translate-x-[1px] transition-transform duration-300 text-sm">
                    →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile-only CTA */}
        <div className="flex md:hidden justify-center mt-10">
          <button className="group relative inline-flex items-center justify-center rounded-full text-xs uppercase tracking-widest font-semibold transition-transform duration-300">
            <span className="absolute -inset-[1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
            <span className="relative flex items-center gap-2 px-6 py-3 bg-bg border border-stroke rounded-full text-text-primary transition-all">
              View all articles
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-xs">
                →
              </span>
            </span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default Journal;
