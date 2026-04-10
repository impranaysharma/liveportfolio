"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="glass-panel"
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '90%',
        maxWidth: '1200px',
        padding: '12px 20px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 50,
      }}
    >
      <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--primary-color)', fontFamily: 'var(--font-geist-mono)' }}>
        Dev<span style={{ color: 'var(--text-main)' }}>Portfolio</span>
      </div>
      <ul style={{ display: 'flex', gap: '32px', listStyle: 'none', margin: 0, padding: 0 }}>
        <li><a href="#about" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color='var(--primary-color)'} onMouseOut={e => e.currentTarget.style.color='inherit'}>About</a></li>
        <li><a href="#skills" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color='var(--primary-color)'} onMouseOut={e => e.currentTarget.style.color='inherit'}>Skills</a></li>
        <li><a href="#projects" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color='var(--primary-color)'} onMouseOut={e => e.currentTarget.style.color='inherit'}>Projects</a></li>
      </ul>
    </motion.nav>
  );
}
