import React from "react";
import ThreeBackground from "@/components/ThreeBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSkills from "@/components/AboutSkills";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main>
      <ThreeBackground />
      <Navbar />
      <Hero />
      <AboutSkills />
      <Projects />
      
      {/* Simple Footer */}
      <footer style={{ textAlign: 'center', padding: '40px 20px', borderTop: '1px solid var(--glass-border)', color: 'var(--text-muted)' }}>
        <p style={{ fontFamily: 'var(--font-geist-mono)', fontSize: '0.9rem' }}>© 2026 Pranay Sharma. Built with Next.js & Three.js.</p>
      </footer>
    </main>
  );
}
