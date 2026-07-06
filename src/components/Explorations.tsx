import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface ExplorationItem {
  id: number;
  title: string;
  imageUrl: string;
  rotation: string;
  col: "left" | "right";
}

const items: ExplorationItem[] = [
  {
    id: 1,
    title: "Custom React State Sandbox",
    imageUrl: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80",
    rotation: "-rotate-[4deg]",
    col: "left",
  },
  {
    id: 2,
    title: "WebRTC Video Streaming Engine",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    rotation: "rotate-[3deg]",
    col: "right",
  },
  {
    id: 3,
    title: "Pure CSS Halftone Generator",
    imageUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80",
    rotation: "-rotate-[2deg]",
    col: "left",
  },
  {
    id: 4,
    title: "GraphQL Apollo Orchestrator",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    rotation: "rotate-[5deg]",
    col: "right",
  },
  {
    id: 5,
    title: "Redis Caching Benchmark Layer",
    imageUrl: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80",
    rotation: "-rotate-[3deg]",
    col: "left",
  },
  {
    id: 6,
    title: "Framer Motion Physics Drag",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    rotation: "rotate-[2deg]",
    col: "right",
  },
];

export const Explorations: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const [activeItem, setActiveItem] = useState<ExplorationItem | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    const leftCol = leftColRef.current;
    const rightCol = rightColRef.current;

    if (!container || !content || !leftCol || !rightCol) return;

    // Pin Title block in center of viewport using GSAP ScrollTrigger
    const pinTrigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom bottom",
      pin: content,
      pinSpacing: false,
    });

    // Parallax scrolling: Move left column up
    const leftTween = gsap.fromTo(
      leftCol,
      { y: "15vh" },
      {
        y: "-15vh",
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      }
    );

    // Parallax scrolling: Move right column down
    const rightTween = gsap.fromTo(
      rightCol,
      { y: "-10vh" },
      {
        y: "10vh",
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      }
    );

    return () => {
      pinTrigger.kill();
      leftTween.scrollTrigger?.kill();
      leftTween.kill();
      rightTween.scrollTrigger?.kill();
      rightTween.kill();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="explorations"
      className="relative bg-bg select-none overflow-hidden"
      style={{ height: "250vh" }}
    >
      {/* Halftone Overlay on background */}
      <div className="absolute inset-0 halftone-overlay opacity-[0.05] pointer-events-none z-0" />

      {/* Layer 1: Pinned Center Content */}
      <div
        ref={contentRef}
        className="absolute top-0 left-0 w-full h-screen z-10 flex flex-col justify-center items-center text-center pointer-events-none px-6"
      >
        <div className="max-w-xl pointer-events-auto flex flex-col items-center">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
              Explorations
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-text-primary tracking-tight mb-6">
            Code <span className="font-display italic font-semibold">sandbox</span>
          </h2>

          {/* Subtext */}
          <p className="text-sm md:text-base text-muted max-w-sm font-light mb-8 leading-relaxed">
            A collection of experimental code sandboxes, API trials, and performance benchmarks.
          </p>

          {/* Dribbble CTA Button */}
          <a
            href="https://github.com/NaveenWebDevloper"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center rounded-full text-xs uppercase tracking-widest font-semibold transition-transform duration-300 hover:scale-105"
          >
            <span
              className="absolute -inset-[1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift"
              style={{ backgroundSize: "200% 200%" }}
            />
            <span className="relative flex items-center gap-2 px-6 py-3 bg-bg border border-stroke rounded-full text-text-primary group-hover:border-transparent transition-colors">
              Follow on GitHub
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs text-muted group-hover:text-text-primary">
                ↗
              </span>
            </span>
          </a>
        </div>
      </div>

      {/* Layer 2: Parallax Columns Grid */}
      <div className="relative z-20 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 h-full flex items-center justify-center pointer-events-none">
        <div className="grid grid-cols-2 gap-10 md:gap-40 w-full items-start">
          
          {/* Left Column */}
          <div ref={leftColRef} className="flex flex-col gap-24 md:gap-48 pointer-events-auto">
            {items
              .filter((item) => item.col === "left")
              .map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveItem(item)}
                  className={`relative aspect-square w-full max-w-[320px] mx-auto rounded-2xl overflow-hidden bg-surface border border-stroke shadow-2xl cursor-zoom-in group ${item.rotation} hover:rotate-0 hover:scale-105 transition-all duration-500 ease-out`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-xs text-text-primary font-medium tracking-wide">
                      {item.title}
                    </span>
                  </div>
                </div>
              ))}
          </div>

          {/* Right Column */}
          <div ref={rightColRef} className="flex flex-col gap-24 md:gap-48 mt-24 md:mt-48 pointer-events-auto">
            {items
              .filter((item) => item.col === "right")
              .map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveItem(item)}
                  className={`relative aspect-square w-full max-w-[320px] mx-auto rounded-2xl overflow-hidden bg-surface border border-stroke shadow-2xl cursor-zoom-in group ${item.rotation} hover:rotate-0 hover:scale-105 transition-all duration-500 ease-out`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-xs text-text-primary font-medium tracking-wide">
                      {item.title}
                    </span>
                  </div>
                </div>
              ))}
          </div>

        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-surface border border-stroke flex items-center justify-center text-text-primary hover:bg-stroke transition-colors text-lg"
            >
              &times;
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-stroke shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="max-w-full max-h-[80vh] object-contain rounded-t-2xl"
              />
              <div className="bg-surface p-4 border-t border-stroke flex justify-between items-center">
                <span className="text-sm font-semibold tracking-wide text-text-primary">
                  {activeItem.title}
                </span>
                <span className="text-xs text-muted">Playground Sandbox</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Explorations;
