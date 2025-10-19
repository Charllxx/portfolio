import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const sections = [
  {
    id: "uiux",
    title: "UI/UX Design",
    description: "Beautiful interfaces and intuitive user experiences",
    projects: [
      { title: "Mobile App Redesign", desc: "Redesigned a fintech app for better usability.", image: "/images/uiux1.png" },
      { title: "E-commerce UX Audit", desc: "Conducted audit and improvements for an online store.", image: "/images/uiux2.png" },
      { title: "Portfolio UI", desc: "Crafted a sleek and modern xc portfolio layout.", image: "/images/uiux3.png" },
    ]
  },
  {
    id: "roblox",
    title: "Roblox Development",
    description: "Scripting engaging Roblox games and experiences",
    projects: [
      { title: "Adventure Game", desc: "Designed a multi-level platformer with Lua scripting.", image: "/images/roblox1.png" },
      { title: "Roleplay Hub", desc: "Developed interactive features for roleplay community.", image: "/images/roblox2.png" },
      { title: "Simulation Game", desc: "Built a tycoon-style simulator with progression systems.", image: "/images/roblox3.png" },
    ]
  },
  {
    id: "web",
    title: "Web Development",
    description: "Modern, responsive, full-stack web applications",
    projects: [
      { title: "Startup Landing Page", desc: "Developed a clean and animated landing page.", image: "/images/web1.png" },
      { title: "Blog CMS", desc: "Created a custom blog system with markdown support.", image: "/images/web2.png" },
      { title: "Portfolio Website", desc: "This portfolio, built with React and Tailwind CSS.", image: "/images/web3.png" },
    ]
  }
];

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-black text-white font-sans scroll-smooth">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md border-b border-gray-800 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap justify-between items-center">
          <h1 className="text-xl font-bold w-full sm:w-auto mb-2 sm:mb-0">Oluwole Charles Peter</h1>
          <div className="space-x-2 sm:space-x-4 flex flex-wrap justify-center">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="hover:text-gray-300 transition-colors text-sm sm:text-base">
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-4 pt-32 sm:pt-20">
        <motion.h1 
          className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Welcome to My Portfolio
        </motion.h1>
        <motion.p 
          className="text-lg sm:text-xl md:text-2xl mb-6 text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          UI/UX Design | Roblox Development | Web Development
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <a href="#uiux">
            <Button size="lg" className="rounded-2xl bg-white text-black hover:bg-gray-300">
              Explore My Work
            </Button>
          </a>
        </motion.div>
      </section>

      {/* Portfolio Sections */}
      {sections.map((section, i) => (
        <section key={section.id} id={section.id} className="py-16 px-4 sm:px-6 md:px-20 bg-gray-900 border-t border-gray-700">
          <motion.h2 
            className="text-3xl sm:text-4xl font-semibold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {section.title}
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-gray-300 mb-8 max-w-2xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {section.description}
          </motion.p>

          {/* Project Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {section.projects.map((project, idx) => (
              <Card key={idx} className="bg-gray-800 text-white rounded-2xl shadow-xl overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-40 object-cover" />
                <CardContent className="p-6">
                  <h3 className="text-lg sm:text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-400">{project.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ))}

      {/* Footer */}
      <footer className="bg-black text-gray-500 py-10 text-center text-sm px-4">
        <p>&copy; {new Date().getFullYear()} Oluwole Charles Peter. All rights reserved.</p>
      </footer>
    </main>
  );
}
