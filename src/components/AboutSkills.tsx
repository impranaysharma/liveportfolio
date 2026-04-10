"use client";
import React from "react";
import { motion } from "framer-motion";
import { Code2, Database, Layout, Server, Cpu, Globe } from "lucide-react";

export default function AboutSkills() {
  const skills = [
    { name: "Frontend Development", icon: <Layout size={24} />, desc: "React, Next.js, Three.js, GSAP" },
    { name: "Backend Architecture", icon: <Server size={24} />, desc: "Node.js, Express, REST APIs, GraphQL" },
    { name: "Database Design", icon: <Database size={24} />, desc: "MongoDB, PostgreSQL, Redis" },
    { name: "Core Programming", icon: <Code2 size={24} />, desc: "TypeScript, JavaScript, Python, C++" },
    { name: "Cloud & DevOps", icon: <Globe size={24} />, desc: "AWS, Docker, CI/CD pipelines, Vercel" },
    { name: "System Optimization", icon: <Cpu size={24} />, desc: "Performance tuning, Webpack, Caching" }
  ];

  return (
    <section id="skills" style={{ padding: '100px 5%', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-color)', marginBottom: '8px' }}>
            <Cpu size={20} />
            <span style={{ fontFamily: 'var(--font-geist-mono)', fontWeight: 'bold' }}>ABOUT MY SKILLS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: '16px', color: 'var(--text-main)', fontWeight: '800' }}>
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '48px', maxWidth: '600px', lineHeight: '1.6' }}>
            A comprehensive overview of my technical expertise and the powerful tools I use to build robust, scalable, and stunning systems.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel"
              style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px', transition: 'transform 0.3s' }}
              onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ color: 'var(--primary-color)', padding: '12px', background: 'var(--glass-bg)', borderRadius: '12px', width: 'fit-content' }}>
                {skill.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{skill.name}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
