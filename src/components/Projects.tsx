"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { OrnateCorner } from "./OrnateCorner";

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

const projects = [
  {
    id: 1,
    title: "Algo_Visualizer.exe",
    context: "1st-Year Core Build",
    description: "An interactive visualization tool for complex graph algorithms (Dijkstra, A*, BFS/DFS) built to deeply understand pathfinding mechanics.",
    tech: ["React", "TypeScript", "Framer Motion"],
    link: "#",
    github: "#",
    color: "#d4ff00"
  },
  {
    id: 2,
    title: "Campus_Grid",
    context: "Hackathon Winner",
    description: "A decentralized utility app for university students to trade academic resources and track campus events in real-time.",
    tech: ["Next.js", "Tailwind", "Supabase"],
    link: "#",
    github: "#",
    color: "#ededed"
  },
  {
    id: 3,
    title: "Neural_Micro",
    context: "Personal Experiment",
    description: "A lightweight AI micro-tool utilizing WebGL for rendering generative art based on user prompt embeddings.",
    tech: ["Three.js", "React Fiber", "OpenAI API"],
    link: "#",
    github: "#",
    color: "#242429"
  }
];

export default function Projects() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "calc(-100% + 100vw)"]);

  return (
    <section id="work" ref={targetRef} className="relative h-[150vh] bg-obsidian">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        <div className="absolute top-8 md:top-20 left-4 md:left-8 z-10 mix-blend-difference pointer-events-none">
          <div className="flex items-center gap-4 mb-4">
            <h2 className="heading-section text-chalk">Showcase</h2>
            <div className="w-12 h-[1px] bg-chalk"></div>
            <span className="text-meta text-chalk">03 // PROJECTS</span>
          </div>
        </div>

        <motion.div style={{ x }} className="flex h-full pb-20 pt-32 md:pt-40 items-center">
          {projects.map((project, idx) => (
            <div 
              key={project.id} 
              className="w-[100vw] sm:w-[80vw] md:w-[60vw] lg:w-[45vw] h-[60vh] md:h-[70vh] flex-shrink-0 px-4 md:px-8 relative group"
            >
              <div className="w-full h-full border-double border-4 border-concrete bg-concrete/10 relative overflow-hidden flex flex-col justify-between p-6 md:p-10 transition-all duration-500 md:hover:border-acid active:border-acid md:hover:shadow-[0_0_30px_rgba(212,255,0,0.2)] active:shadow-[0_0_30px_rgba(212,255,0,0.4)] group">
                
                <OrnateCorner className="absolute -top-1 -left-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20" />
                <OrnateCorner className="absolute -top-1 -right-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20 scale-x-[-1]" />
                <OrnateCorner className="absolute -bottom-1 -left-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20 scale-y-[-1]" />
                <OrnateCorner className="absolute -bottom-1 -right-1 w-6 h-6 text-concrete/50 md:group-hover:text-acid group-active:text-acid transition-colors z-20 scale-x-[-1] scale-y-[-1]" />
                
                {/* Image Placeholder with Parallax effect via CSS */}
                <div className="absolute inset-0 z-0 opacity-20 grayscale md:group-hover:grayscale-0 group-active:grayscale-0 md:group-hover:opacity-40 group-active:opacity-40 transition-all duration-700 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80')] bg-cover bg-center origin-center md:group-hover:scale-105 group-active:scale-105"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-mono text-xs uppercase tracking-widest bg-acid text-obsidian px-2 py-1 font-bold">
                      {project.context}
                    </span>
                    <span className="font-syne text-5xl md:text-8xl font-bold text-concrete/30 pointer-events-none">
                      0{idx + 1}
                    </span>
                  </div>
                  
                  <h3 className="font-syne font-bold text-3xl md:text-5xl uppercase mb-4 text-chalk md:group-hover:text-acid group-active:text-acid transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="font-sans text-chalk/70 max-w-md mb-8">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="font-mono text-xs border border-concrete/50 px-3 py-1 text-chalk/60 backdrop-blur-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 flex gap-4 mt-8 border-t border-concrete pt-6">
                  <a href={project.link} className="flex items-center gap-2 font-mono text-sm uppercase md:hover:text-acid active:text-acid transition-colors magnetic">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                  <a href={project.github} className="flex items-center gap-2 font-mono text-sm uppercase md:hover:text-acid active:text-acid transition-colors magnetic">
                    <GithubIcon className="w-4 h-4" /> Source
                  </a>
                </div>

              </div>
            </div>
          ))}
          
          {/* End spacing */}
          <div className="w-[10vw] flex-shrink-0"></div>
        </motion.div>
      </div>
    </section>
  );
}
