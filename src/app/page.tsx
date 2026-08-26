import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-obsidian overflow-x-hidden selection:bg-acid selection:text-obsidian pt-24">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />
      
      {/* Footer */}
      <footer className="py-8 border-t border-concrete text-center flex flex-col items-center gap-4">
        <div className="font-syne font-bold text-2xl uppercase tracking-widest text-chalk/20">
          <span className="text-acid">HIMANSHU</span> KUMAR
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-chalk/40">
          © {new Date().getFullYear()} // ALL RIGHTS RESERVED
        </div>
      </footer>
    </main>
  );
}
