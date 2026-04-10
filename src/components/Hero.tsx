"use client";
import React from "react";
import { motion } from "framer-motion";
import { Terminal, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 5% 60px 5%',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        maxWidth: '1200px',
        gap: '48px',
        flexWrap: 'wrap'
      }}>
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: '1 1 300px', minWidth: '280px', maxWidth: '600px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-color)', marginBottom: '16px' }}>
            <Terminal size={24} />
            <span style={{ fontFamily: 'var(--font-geist-mono)', fontWeight: 'bold', letterSpacing: '2px', fontSize: 'clamp(0.8rem, 2vw, 1rem)' }}>HELLO WORLD, I AM</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: '1.1', marginBottom: '24px', fontWeight: '800' }}>
            Pranay Sharma <br/>
            <span className="text-gradient" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>Frontend & Backend Programmer</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(1rem, 2vw, 1.2rem)', marginBottom: '40px', maxWidth: '540px', lineHeight: '1.6' }}>
            I build interactive, high-performance applications with deep expertise in Frontend systems, Backend architecture, Python, and Java.
          </p>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <a href="#projects" className="glass-panel" style={{ 
              padding: '14px 28px', 
              fontWeight: 'bold', 
              border: '1px solid var(--primary-color)', 
              color: 'var(--primary-color)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s ease'
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = 'var(--primary-color)';
                e.currentTarget.style.color = '#000';
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = 'var(--glass-bg)';
                e.currentTarget.style.color = 'var(--primary-color)';
              }}
            >
              View My Work <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>

        {/* Right Content - Photo Segment */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{ flex: '1 1 300px', minWidth: '280px', maxWidth: '400px', display: 'flex', justifyContent: 'center' }}
        >
          <div style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '3/4',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 0 40px var(--accent-glow)',
            border: '1px solid var(--glass-border)'
          }}>
            {/* The photo placeholder - utilizing unsplash tech portrait placeholder */}
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop" 
              alt="Developer Photo"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'grayscale(30%) contrast(120%)'
              }}
            />
            
            {/* Overlay gradient to blend bottom of image with background */}
            <div style={{
              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
              background: 'linear-gradient(to top, var(--bg-dark) 0%, transparent 40%)',
              pointerEvents: 'none'
            }} />
            
            <div style={{
              position: 'absolute',
              bottom: '24px',
              left: '24px',
              padding: '8px 16px',
            }} className="glass-panel">
              <p style={{ margin: 0, fontWeight: 'bold', fontSize: '0.9rem' }}>Pranay Sharma</p>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--primary-color)' }}>Software Programmer</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
