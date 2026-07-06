import React from "react";
import { motion } from "framer-motion";
import Lanyard from "./Lanyard/Lanyard";

export const About: React.FC = () => {
  return (
    <section id="journal" className="bg-bg py-24 md:py-36 border-t border-stroke select-none overflow-hidden relative">
      {/* Subtle background gradient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-sky-950/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive 3D Lanyard Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-5 w-full h-[500px] md:h-[580px] bg-surface/30 border border-stroke rounded-3xl relative overflow-hidden flex items-center justify-center shadow-2xl"
          >
            {/* Interactive hint tag */}
            <div className="absolute top-4 left-4 z-10 text-[9px] text-muted uppercase tracking-[0.25em] font-semibold flex items-center gap-1.5 pointer-events-none">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Interactive 3D Badge
            </div>
            
            <div className="absolute bottom-4 text-[10px] text-muted tracking-wider font-light pointer-events-none text-center w-full z-10">
              Drag or grab card to swing
            </div>

            {/* Lanyard canvas renderer */}
            <div className="w-full h-full absolute inset-0">
              <Lanyard
                position={[0, 0, 20]}
                gravity={[0, -40, 0]}
                frontImage="/profile.jpg"
                backImage="/profile.jpg"
                imageFit="cover"
                lanyardWidth={1}
              />
            </div>
          </motion.div>

          {/* Right Column: Bio & Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
                About Me
              </span>
            </div>

            {/* Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary tracking-tight mb-6">
              Naveen <span className="font-display italic font-semibold">Vadla</span>
            </h2>

            {/* Subheading */}
            <p className="text-lg md:text-xl font-light text-text-primary/95 mb-6 leading-relaxed">
              MERN Stack Developer based in India, crafting robust full-stack architectures and fluid user interfaces with 3 years of professional experience.
            </p>

            {/* Bio text paragraph */}
            <p className="text-sm md:text-base text-muted font-light mb-8 leading-relaxed max-w-2xl">
              I specialize in creating pixel-perfect frontend layouts using React and Tailwind CSS, backed by high-throughput backend services written in Node.js, Express, and MongoDB. I enjoy optimizing system design bottlenecks, structuring clean relational/document architectures, and building interactive 3D elements that make the web alive.
            </p>

            {/* Personal Details Grid */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-8 mb-8 border-t border-stroke/50 pt-8">
              <div>
                <h4 className="text-[10px] text-muted uppercase tracking-[0.2em] font-bold mb-1">Experience</h4>
                <p className="text-sm text-text-primary/90 font-light">3+ Years Professional Development</p>
              </div>
              <div>
                <h4 className="text-[10px] text-muted uppercase tracking-[0.2em] font-bold mb-1">Education</h4>
                <p className="text-sm text-text-primary/90 font-light">B.Tech in Computer Science & Eng.</p>
              </div>
              <div>
                <h4 className="text-[10px] text-muted uppercase tracking-[0.2em] font-bold mb-1">Specialization</h4>
                <p className="text-sm text-text-primary/90 font-light">Full-Stack MERN & Systems Dev</p>
              </div>
              <div>
                <h4 className="text-[10px] text-muted uppercase tracking-[0.2em] font-bold mb-1">Core Tech</h4>
                <p className="text-sm text-text-primary/90 font-light">React, Node, Express, MongoDB, TS</p>
              </div>
            </div>

            {/* Social / Action Buttons */}
            <div className="flex flex-wrap gap-4 items-center mt-2">
              <a
                href="https://github.com/NaveenWebDevloper"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center rounded-full text-xs uppercase tracking-widest font-semibold transition-transform duration-300 hover:scale-105"
              >
                <span className="absolute -inset-[1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
                <span className="relative flex items-center gap-2 px-6 py-3.5 bg-text-primary text-bg rounded-full group-hover:bg-bg group-hover:text-text-primary transition-all">
                  GitHub Profile
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs text-muted group-hover:text-bg">
                    ↗
                  </span>
                </span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group relative inline-flex items-center justify-center rounded-full text-xs uppercase tracking-widest font-semibold transition-transform duration-300 hover:scale-105"
              >
                <span className="absolute -inset-[1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
                <span className="relative flex items-center gap-2 px-6 py-3.5 border border-stroke bg-bg rounded-full text-text-primary group-hover:border-transparent transition-all">
                  Let's Talk
                </span>
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;
