"use client";
import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, GitBranch, CodeSquare } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Neon E-Commerce",
      description: "A highly interactive cyberpunk-themed storefront built with Next.js, Framer Motion, and Stripe.",
      tags: ["Next.js", "TypeScript", "Stripe"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "DataViz Dashboard",
      description: "Real-time analytics dashboard rendering massive datasets with D3 and Three.js visualization.",
      tags: ["React", "Three.js", "D3.js"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "AI Chat Interface",
      description: "A sleek, responsive chat application interfaced with OpenAI API featuring live streaming responses.",
      tags: ["OpenAI", "Node.js", "WebSockets"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section id="projects" style={{ padding: '100px 5%', position: 'relative', zIndex: 10, paddingBottom: '150px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--secondary-color)', marginBottom: '8px' }}>
            <CodeSquare size={20} />
            <span style={{ fontFamily: 'var(--font-geist-mono)', fontWeight: 'bold' }}>MY PORTFOLIO</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: '16px', color: 'var(--text-main)', fontWeight: '800' }}>
            Featured <span style={{ color: 'var(--secondary-color)' }}>Projects</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '48px', maxWidth: '600px', lineHeight: '1.6' }}>
            A selection of my recent works that push the boundaries of modern web development and compelling visual design.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ width: '100%', height: '220px', overflow: 'hidden', position: 'relative' }}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', opacity: 0.8 }}
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, var(--bg-dark), transparent)', pointerEvents: 'none' }} />
              </div>
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, gap: '16px' }}>
                <h3 style={{ fontSize: '1.8rem', margin: 0 }}>{project.title}</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0, lineHeight: '1.5', flex: 1 }}>{project.description}</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{ padding: '4px 12px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '20px', fontSize: '0.8rem', color: 'var(--primary-color)' }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '16px', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--glass-border)' }}>
                  <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', fontSize: '0.9rem', transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color='var(--primary-color)'} onMouseOut={e => e.currentTarget.style.color='var(--text-main)'}>
                    <GitBranch size={18} /> Source
                  </a>
                  <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', fontSize: '0.9rem', transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color='var(--secondary-color)'} onMouseOut={e => e.currentTarget.style.color='var(--text-main)'}>
                    <ExternalLink size={18} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
