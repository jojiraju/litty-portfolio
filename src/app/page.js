"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Portfolio() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [clicks, setClicks] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = (e) => {
      const id = Date.now();
      const newClick = { id, x: e.clientX, y: e.clientY };
      setClicks(prev => [...prev, newClick]);
      setTimeout(() => {
        setClicks(prev => prev.filter(c => c.id !== id));
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.5, 0, 0, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const hoverEffect = {
    hover: {
      y: -10,
      scale: 1.02,
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 50px rgba(59, 130, 246, 0.3)',
      borderColor: 'var(--accent-primary)',
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <>
      <div className="animated-bg"></div>

      {/* Interactive Dot Grid Background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -2,
        overflow: 'hidden',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '40px',
        padding: '40px',
        justifyContent: 'center',
        alignContent: 'center',
        pointerEvents: 'none',
        opacity: 0.15
      }}>
        {[...Array(200)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              x: (mousePos.x - 800) * 0.02,
              y: (mousePos.y - 400) * 0.02,
            }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
            style={{
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              background: 'var(--text-secondary)',
              boxShadow: '0 0 10px rgba(255, 255, 255, 0.2)',
            }}
          />
        ))}
      </div>

      {/* Interactive Spotlight */}
      <motion.div
        animate={{
          x: mousePos.x - 250,
          y: mousePos.y - 250,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.5 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: -1,
          filter: 'blur(40px)',
        }}
      />

      {/* Particle Trail Effect */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="cursor-particle"
          animate={{
            x: mousePos.x,
            y: mousePos.y,
            scale: [1, 0.5, 0],
            opacity: [0.6, 0.3, 0],
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
            delay: i * 0.05,
          }}
          style={{
            position: 'fixed',
            top: -10,
            left: -10,
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            background: i % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)',
            filter: 'blur(8px)',
            pointerEvents: 'none',
            zIndex: 9999,
            mixBlendMode: 'screen',
          }}
        />
      ))}

      {/* Click Fire Burst Effect */}
      {clicks.map(click => (
        <div key={click.id} style={{ position: 'fixed', left: click.x, top: click.y, pointerEvents: 'none', zIndex: 10000 }}>
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: (Math.random() - 0.5) * 200,
                y: (Math.random() - 0.5) * 200,
                opacity: 0,
                scale: 0
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{
                position: 'absolute',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: i % 3 === 0 ? '#ff4d00' : (i % 3 === 1 ? '#3b82f6' : '#8b5cf6'),
                filter: 'blur(2px)',
                boxShadow: '0 0 10px #ff4d00',
              }}
            />
          ))}
        </div>
      ))}

      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ padding: '20px 0', borderBottom: '1px solid var(--glass-border)', position: 'fixed', top: 0, width: '100%', zIndex: 100, backdropFilter: 'blur(10px)' }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <motion.h2
            whileHover={{ scale: 1.05 }}
            style={{ fontSize: '1.5rem', fontWeight: 800, cursor: 'pointer' }}
          >
            <span className="text-gradient">LW</span>.
          </motion.h2>
          <div style={{ display: 'flex', gap: '20px', color: 'var(--text-secondary)' }}>
            <motion.a whileHover={{ color: 'var(--accent-primary)', y: -2 }} href="#about" style={{ fontSize: '0.9rem', fontWeight: 500 }}>About</motion.a>
            <motion.a whileHover={{ color: 'var(--accent-primary)', y: -2 }} href="#experience" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Experience</motion.a>
            <motion.a whileHover={{ color: 'var(--accent-primary)', y: -2 }} href="#skills" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Skills</motion.a>
            <motion.a whileHover={{ color: 'var(--accent-primary)', y: -2 }} href="#education" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Education</motion.a>
          </div>
        </div>
      </motion.nav>

      <main className="container" style={{ paddingTop: '120px', paddingBottom: '100px' }}>

        {/* Hero Section */}
        <section id="about" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', flexWrap: 'wrap-reverse', marginBottom: '80px' }}>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '800px', flex: '1 1 500px' }}
          >
            <motion.div variants={fadeUpVariant} style={{ padding: '8px 16px', borderRadius: '20px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)', width: 'fit-content', fontSize: '0.875rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981', animation: 'pulse 2s infinite' }}></span>
              Available for Freelance Opportunities
            </motion.div>
            <motion.h1 variants={fadeUpVariant} style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 1.1 }}>
              Hi, I'm <br />
              <span className="text-gradient">Litty Wilson</span>
            </motion.h1>
            <motion.h2 variants={fadeUpVariant} style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', fontWeight: 400 }}>
              Social Media Manager & English Professional
            </motion.h2>
            <motion.p variants={fadeUpVariant} style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '600px', lineHeight: 1.8 }}>
              Motivated student with a solid educational foundation and strong technical skills in various software applications. Highly organized with exceptional time management abilities, ready to contribute to diverse professional environments.
            </motion.p>

            <motion.div variants={fadeUpVariant} style={{ display: 'flex', gap: '16px', marginTop: '20px', flexWrap: 'wrap' }}>
              <motion.a
                href="mailto:littywilson001@gmail.com"
                className="glass-panel"
                variants={hoverEffect}
                whileHover="hover"
                style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600 }}
              >
                littywilson001@gmail.com
              </motion.a>
              <motion.div
                className="glass-panel"
                variants={hoverEffect}
                whileHover="hover"
                style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, color: 'var(--text-secondary)' }}
              >
                +91 8281735726
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 0.8, ease: "easeOut", delay: 0.2 },
              scale: { duration: 0.8, ease: "easeOut", delay: 0.2 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}
          >
            <div style={{
              width: '350px',
              height: '350px',
              borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
              overflow: 'hidden',
              border: '4px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2), 0 0 40px rgba(59, 130, 246, 0.2)',
              position: 'relative',
              animation: 'morph 8s ease-in-out infinite'
            }}>
              <img
                src="/profile.png"
                alt="Litty"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.4) 20%, transparent 50%, rgba(0, 0, 0, 0.4) 80%, rgba(0, 0, 0, 0.9) 100%)',
                pointerEvents: 'none'
              }}></div>
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="experience" style={{ marginBottom: '100px' }}>
          <motion.h3
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            style={{ fontSize: '2.5rem', marginBottom: '40px' }}
          >
            Work <span className="text-gradient">Experience</span>
          </motion.h3>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}
          >

            {/* Job 1 */}
            <motion.div variants={fadeUpVariant}>
              <motion.div
                className="glass-panel"
                variants={hoverEffect}
                whileHover="hover"
                style={{ padding: '40px', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, var(--accent-primary), transparent)' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
                  <div>
                    <h4 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Social Media Manager</h4>
                    <p style={{ color: 'var(--accent-secondary)', fontWeight: 600, marginBottom: '16px' }}>APEX RN PREP</p>
                  </div>
                  <div style={{ padding: '6px 16px', borderRadius: '20px', background: 'var(--bg-secondary)', fontSize: '0.875rem' }}>
                    2024 - 2025
                  </div>
                </div>
                <ul style={{ color: 'var(--text-secondary)', listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <li style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ color: 'var(--accent-primary)' }}>▹</span>
                    Oversaw daily content creation and curation for Facebook, Twitter, Instagram, and LinkedIn.
                  </li>
                  <li style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ color: 'var(--accent-primary)' }}>▹</span>
                    Formulated social media strategies that resulted in increased sales and audience growth.
                  </li>
                </ul>
              </motion.div>
            </motion.div>

            {/* Job 2 */}
            <motion.div variants={fadeUpVariant}>
              <motion.div
                className="glass-panel"
                variants={hoverEffect}
                whileHover="hover"
                style={{ padding: '40px', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, #10b981, transparent)' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
                  <div>
                    <h4 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Course Coordinator</h4>
                    <p style={{ color: '#10b981', fontWeight: 600, marginBottom: '16px' }}>APEX RN PREP</p>
                  </div>
                  <div style={{ padding: '6px 16px', borderRadius: '20px', background: 'var(--bg-secondary)', fontSize: '0.875rem' }}>
                    2024 - 2025
                  </div>
                </div>
                <ul style={{ color: 'var(--text-secondary)', listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <li style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ color: '#10b981' }}>▹</span>
                    Maintained communication among students, faculty, and administrative staff.
                  </li>
                  <li style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ color: '#10b981' }}>▹</span>
                    Organized student registration processes for various courses and workshops.
                  </li>
                </ul>
              </motion.div>
            </motion.div>

            {/* Job 3 */}
            <motion.div variants={fadeUpVariant}>
              <motion.div
                className="glass-panel"
                variants={hoverEffect}
                whileHover="hover"
                style={{ padding: '40px', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, var(--accent-secondary), transparent)' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
                  <div>
                    <h4 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Online English Tutor</h4>
                    <p style={{ color: 'var(--accent-secondary)', fontWeight: 600, marginBottom: '16px' }}>FOCUS FIVE TUITIONS</p>
                  </div>
                  <div style={{ padding: '6px 16px', borderRadius: '20px', background: 'var(--bg-secondary)', fontSize: '0.875rem' }}>
                    2024
                  </div>
                </div>
                <ul style={{ color: 'var(--text-secondary)', listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <li style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ color: 'var(--accent-primary)' }}>▹</span>
                    Conducted individualized tutoring sessions to advance English language proficiency.
                  </li>
                  <li style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ color: 'var(--accent-primary)' }}>▹</span>
                    Provided constructive feedback on student progress and learning goals.
                  </li>
                </ul>
              </motion.div>
            </motion.div>

          </motion.div>
        </section>

        {/* Skills Section */}
        <section id="skills" style={{ marginBottom: '100px' }}>
          <motion.h3
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            style={{ fontSize: '2.5rem', marginBottom: '40px' }}
          >
            Professional <span className="text-gradient">Skills</span>
          </motion.h3>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel"
            style={{ padding: '40px', display: 'flex', flexWrap: 'wrap', gap: '16px' }}
          >
            {['Communication skills', 'Editing proficiency', 'Time management', 'Content creation', 'Classroom management', 'Curriculum development', 'Management Skills'].map((skill, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariant}
                whileHover={{ y: -4, borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)' }}
                transition={{ duration: 0.2 }}
                style={{
                  padding: '12px 24px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '8px',
                  fontWeight: 500,
                  cursor: 'default',
                }}
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Education Section */}
        <section id="education" style={{ marginBottom: '100px' }}>
          <motion.h3
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            style={{ fontSize: '2.5rem', marginBottom: '40px' }}
          >
            Education <span className="text-gradient">Journey</span>
          </motion.h3>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}
          >

            <motion.div variants={fadeUpVariant}>
              <motion.div
                className="glass-panel"
                variants={hoverEffect}
                whileHover="hover"
                style={{ padding: '30px', height: '100%' }}
              >
                <div style={{ color: 'var(--accent-primary)', marginBottom: '10px', fontSize: '0.875rem' }}>Persuing</div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>B.ED IN ENGLISH</h4>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>PGP College of Education, Namakkal, Tamil Nadu</p>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUpVariant}>
              <motion.div
                className="glass-panel"
                variants={hoverEffect}
                whileHover="hover"
                style={{ padding: '30px', height: '100%' }}
              >
                <div style={{ color: 'var(--accent-primary)', marginBottom: '10px', fontSize: '0.875rem' }}>2024</div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>MASTER OF ARTS</h4>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Naipunnya Institute of Management and Information Thrissur</p>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUpVariant}>
              <motion.div
                className="glass-panel"
                variants={hoverEffect}
                whileHover="hover"
                style={{ padding: '30px', height: '100%' }}
              >
                <div style={{ color: 'var(--accent-primary)', marginBottom: '10px', fontSize: '0.875rem' }}>2022</div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>BA ENGLISH LITERATURE</h4>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>St. Mary's College Wayanad, Kerala</p>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUpVariant}>
              <motion.div
                className="glass-panel"
                variants={hoverEffect}
                whileHover="hover"
                style={{ padding: '30px', height: '100%' }}
              >
                <div style={{ color: 'var(--accent-primary)', marginBottom: '10px', fontSize: '0.875rem' }}>2019</div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>DHSC</h4>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Emor Girls Higher Secondary School Vazhikkadavu, Kerala</p>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUpVariant}>
              <motion.div
                className="glass-panel"
                variants={hoverEffect}
                whileHover="hover"
                style={{ padding: '30px', height: '100%' }}
              >
                <div style={{ color: 'var(--accent-primary)', marginBottom: '10px', fontSize: '0.875rem' }}>2017</div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>SSLC</h4>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>MPM Higher Secondary School Chungathara, Kerala</p>
              </motion.div>
            </motion.div>

          </motion.div>
        </section>

        {/* Projects & Publications Section */}
        <section id="projects" style={{ marginBottom: '100px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px' }}>
            <div>
              <motion.h3
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                style={{ fontSize: '2.5rem', marginBottom: '40px' }}
              >
                Research <span className="text-gradient">Projects</span>
              </motion.h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {['Trauma of war: genocide and captivity of the Yazidi community', 'Resonance of sufferings: An exploration of trauma'].map((project, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUpVariant}
                    className="glass-panel"
                    style={{ padding: '24px' }}
                  >
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{project}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <motion.h3
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                style={{ fontSize: '2.5rem', marginBottom: '40px' }}
              >
                Key <span className="text-gradient">Publications</span>
              </motion.h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {['Traumatic experiences, genocide, and captivity of the Yazidi community', 'The traumatic experience of child abuse'].map((pub, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUpVariant}
                    className="glass-panel"
                    style={{ padding: '24px' }}
                  >
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{pub}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Awards Section */}
        <section style={{ marginBottom: '100px' }}>
          <motion.h3
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            style={{ fontSize: '2.5rem', marginBottom: '40px' }}
          >
            Honors & <span className="text-gradient">Awards</span>
          </motion.h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            {['Excellence: Best Outgoing Student Award'].map((award, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariant}
                className="glass-panel"
                style={{ padding: '20px 40px', background: 'rgba(255, 215, 0, 0.05)', borderColor: 'rgba(255, 215, 0, 0.2)' }}
              >
                <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#ffd700' }}>{award}</p>
              </motion.div>
            ))}
          </div>
        </section>

      </main>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{ padding: '40px 0', borderTop: '1px solid var(--glass-border)', textAlign: 'center', color: 'var(--text-secondary)' }}
      >
        <p>© {new Date().getFullYear()} Litty Wilson. All rights reserved.</p>
      </motion.footer>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)' }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            style={{
              position: 'fixed',
              bottom: '40px',
              right: '40px',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: 'rgba(16, 185, 129, 0.2)',
              border: '1px solid rgba(16, 185, 129, 0.5)',
              color: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              cursor: 'pointer',
              zIndex: 1000,
              backdropFilter: 'blur(10px)'
            }}
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
