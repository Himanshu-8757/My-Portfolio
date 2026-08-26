"use client";

import React, { useState } from "react";
import { OrnateCorner } from "./OrnateCorner";

export default function Contact() {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [message, setMessage] = useState("");
  const [channel, setChannel] = useState<"whatsapp" | "email">("whatsapp");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) {
      alert("Please fill in your name and message.");
      return;
    }

    const fullMessage = `Hi Himanshu,\n\nName: ${name}\nContact: ${contactInfo}\n\nMessage: ${message}`;

    if (channel === "whatsapp") {
      const waUrl = `https://wa.me/918757174785?text=${encodeURIComponent(fullMessage)}`;
      window.open(waUrl, "_blank");
    } else {
      const mailtoUrl = `mailto:himanshu9507250@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(fullMessage)}`;
      window.location.href = mailtoUrl;
    }
  };

  const socials = [
    { name: "GITHUB", url: "https://github.com/Himanshu-8757", icon: "↗" },
    { name: "LINKEDIN", url: "https://www.linkedin.com/in/himanshu-kumar-b32509274", icon: "↗" },
    { name: "TWITTER / X", url: "https://twitter.com", icon: "↗" },
    { name: "DISCORD", url: "https://discord.com", icon: "↗" },
  ];

  return (
    <section id="contact" className="py-32 px-4 md:px-8 max-w-7xl mx-auto border-t border-concrete">
      <div className="flex items-center gap-4 mb-16">
        <h2 className="heading-section">CONTACT</h2>
        <div className="h-[1px] bg-concrete flex-grow hidden md:block"></div>
        <span className="text-meta">05 // COMMS</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Form */}
        <div className="lg:col-span-7 p-8 md:p-10 border-double border-4 border-concrete bg-concrete/5 relative group transition-colors hover:border-acid">
          <OrnateCorner className="absolute -top-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-20" />
          <OrnateCorner className="absolute -top-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-20 scale-x-[-1]" />
          <OrnateCorner className="absolute -bottom-1 -left-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-20 scale-y-[-1]" />
          <OrnateCorner className="absolute -bottom-1 -right-1 w-6 h-6 text-concrete/50 group-hover:text-acid transition-colors z-20 scale-x-[-1] scale-y-[-1]" />

          <div className="relative z-10 space-y-8">
            <div>
              <div className="text-meta text-acid mb-4">[COMMUNICATION_LINK // ACTIVE]</div>
              <h2 className="font-syne text-3xl font-bold uppercase text-chalk">Establish Connection</h2>
              <p className="text-chalk/60 mt-2 font-sans text-sm">
                Open for collaborations, hackathons, and software engineering roles.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative group/input">
                <label className="block text-xs font-mono uppercase tracking-widest text-chalk/60 mb-2 group-focus-within/input:text-acid transition-colors">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full bg-obsidian/80 border border-concrete focus:border-acid px-4 py-4 text-chalk outline-none font-mono transition-colors placeholder:text-chalk/20"
                />
              </div>

              <div className="relative group/input">
                <label className="block text-xs font-mono uppercase tracking-widest text-chalk/60 mb-2 group-focus-within/input:text-acid transition-colors">
                  Your Email / WhatsApp No.
                </label>
                <input
                  type="text"
                  required
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="alex@example.com or +91..."
                  className="w-full bg-obsidian/80 border border-concrete focus:border-acid px-4 py-4 text-chalk outline-none font-mono transition-colors placeholder:text-chalk/20"
                />
              </div>

              <div className="relative group/input">
                <label className="block text-xs font-mono uppercase tracking-widest text-chalk/60 mb-2 group-focus-within/input:text-acid transition-colors">
                  Project Details / Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Discussing a new project or role..."
                  className="w-full bg-obsidian/80 border border-concrete focus:border-acid px-4 py-4 text-chalk outline-none font-mono transition-colors resize-none placeholder:text-chalk/20"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-chalk/60 mb-2">
                  Send Message Via
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setChannel("whatsapp")}
                    className={`py-4 px-4 font-mono text-xs uppercase tracking-wider border transition-all ${
                      channel === "whatsapp"
                        ? "border-green-500 bg-green-500/10 text-green-400 font-bold"
                        : "border-concrete text-chalk/50 hover:border-chalk/50"
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${channel === "whatsapp" ? "bg-green-500 animate-pulse" : "bg-concrete"}`}></div>
                      WhatsApp (+91 8757174785)
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel("email")}
                    className={`py-4 px-4 font-mono text-xs uppercase tracking-wider border transition-all ${
                      channel === "email"
                        ? "border-acid bg-acid/10 text-acid font-bold"
                        : "border-concrete text-chalk/50 hover:border-chalk/50"
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${channel === "email" ? "bg-acid animate-pulse" : "bg-concrete"}`}></div>
                      Email Dispatch
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 border-double border-4 border-concrete bg-transparent text-chalk font-syne font-bold uppercase tracking-widest hover:bg-acid hover:text-obsidian hover:border-acid transition-all duration-300 magnetic"
              >
                Initiate Sequence →
              </button>
            </form>
          </div>
        </div>

        {/* Right Column - Socials Grid */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 border-double border-4 border-concrete bg-concrete/5 relative group transition-colors hover:border-acid flex items-center justify-between"
            >
              <OrnateCorner className="absolute -top-1 -left-1 w-4 h-4 text-concrete/50 group-hover:text-acid transition-colors z-20" />
              <OrnateCorner className="absolute -top-1 -right-1 w-4 h-4 text-concrete/50 group-hover:text-acid transition-colors z-20 scale-x-[-1]" />
              <OrnateCorner className="absolute -bottom-1 -left-1 w-4 h-4 text-concrete/50 group-hover:text-acid transition-colors z-20 scale-y-[-1]" />
              <OrnateCorner className="absolute -bottom-1 -right-1 w-4 h-4 text-concrete/50 group-hover:text-acid transition-colors z-20 scale-x-[-1] scale-y-[-1]" />

              <div className="relative z-10 flex flex-col gap-1">
                <span className="text-meta text-acid text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                  [EXTERNAL_LINK]
                </span>
                <span className="font-syne font-bold text-xl uppercase text-chalk group-hover:text-acid transition-colors">
                  {social.name}
                </span>
              </div>
              <span className="font-mono text-2xl text-concrete group-hover:text-acid transition-colors relative z-10 group-hover:-translate-y-1 group-hover:translate-x-1 duration-300">
                {social.icon}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
