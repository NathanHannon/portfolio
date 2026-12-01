// src/About/About.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import html5 from '../../assets/tech-logos/html.svg';
import css3 from '../../assets/tech-logos/css.svg';
import javascript from '../../assets/tech-logos/javascript.svg';
import linux from '../../assets/tech-logos/linux.svg';
import typescript from '../../assets/tech-logos/typescript.svg';
import angular from '../../assets/tech-logos/angular.svg';
import react from '../../assets/tech-logos/react.svg';
import nodejs from '../../assets/tech-logos/nodejs.svg';
import csharp from '../../assets/tech-logos/csharp.svg';
import go from '../../assets/tech-logos/go.svg';
import java from '../../assets/tech-logos/java.svg';
import mongodb from '../../assets/tech-logos/mongodb.svg';
import postgresql from '../../assets/tech-logos/postgresql.svg';
import mssql from '../../assets/tech-logos/microsoft-sql-server.svg';
import python from '../../assets/tech-logos/python.svg';
import docker from '../../assets/tech-logos/docker.svg';
import './About.scss';

const skillGroups = [
    {
        category: 'Frontend',
        skills: [
            { name: 'HTML5', icon: html5 },
            { name: 'CSS3', icon: css3 },
            { name: 'JavaScript', icon: javascript },
            { name: 'TypeScript', icon: typescript },
            { name: 'React', icon: react },
            { name: 'Angular', icon: angular },
        ],
    },
    {
        category: 'Backend & Languages',
        skills: [
            { name: 'Node.js', icon: nodejs },
            { name: 'C#', icon: csharp },
            { name: 'Go', icon: go },
            { name: 'Java', icon: java },
            { name: 'Python', icon: python },
        ],
    },
    {
        category: 'Data & Infrastructure',
        skills: [
            { name: 'PostgreSQL', icon: postgresql },
            { name: 'SQL Server', icon: mssql },
            { name: 'MongoDB', icon: mongodb },
            { name: 'Docker', icon: docker },
            { name: 'Linux', icon: linux },
        ],
    },
];

// Animation variants for Framer Motion
const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.06, duration: 0.55, ease: [0.4, 0, 0.2, 1] },
    }),
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.05, delayChildren: 0.1 },
    },
};

const About = () => {
    return (
        <div className="aboutPage">
            <Helmet>
                <title>Nathan Hannon | Software Developer</title>
            </Helmet>

            {/* ══ HERO SECTION ══ */}
            <section className="hero-section">
                <div className="hero-inner">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <span className="hero-label mono">Software Developer</span>
                        <h1 className="hero-title">
                            Hi, I'm Nathan.{' '}
                            <em className="hero-title-accent">I build thoughtful software.</em>
                        </h1>
                        <p className="hero-description">
                            Full-stack engineer focused on clean architecture, resilient backends,
                            and intuitive user interfaces that make a meaningful impact.
                        </p>
                        <div className="hero-actions">
                            <Link to="/projects" className="btn btn-primary hero-btn">
                                View Projects
                            </Link>
                            <Link to="/contact" className="btn-ghost hero-btn">
                                Get in Touch
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <div className="hero-code-wrapper">
                            <div className="hero-code-card" aria-label="Developer profile summary">
                                <div className="code-card-header">
                                    <div className="code-card-dots" aria-hidden="true">
                                        <span />
                                        <span />
                                        <span />
                                    </div>
                                    <span className="code-card-filename mono">nathan.config.ts</span>
                                </div>
                                <pre className="code-card-body mono">
                                    <code>
                                        <span className="tok-kw">export const</span>{' '}
                                        <span className="tok-id">developer</span> = {'{\n'}
                                        {'  '}<span className="tok-key">name</span>:{' '}
                                        <span className="tok-str">'Nathan Hannon'</span>,{'\n'}
                                        {'  '}<span className="tok-key">role</span>:{' '}
                                        <span className="tok-str">'Full-Stack Developer'</span>,{'\n'}
                                        {'  '}<span className="tok-key">focus</span>: [{'\n'}
                                        {'    '}<span className="tok-str">'Web Architecture'</span>,{'\n'}
                                        {'    '}<span className="tok-str">'APIs & Databases'</span>,{'\n'}
                                        {'    '}<span className="tok-str">'Developer Experience'</span>,{'\n'}
                                        {'  '}],{'\n'}
                                        {'  '}<span className="tok-key">craft</span>:{' '}
                                        <span className="tok-str">'clean, scalable, fast'</span>,{'\n'}
                                        {'};'}
                                    </code>
                                </pre>
                            </div>
                            <div className="hero-glow" aria-hidden="true" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ══ ABOUT SECTION ══ */}
            <section className="about-section">
                <div className="about-inner">
                    <motion.div
                        className="about-text"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUp}
                    >
                        <span className="section-label mono">About</span>
                        <h2 className="section-heading">Full-Stack Developer</h2>
                        <p>
                            With years of experience across the stack, I handle front-end interfaces,
                            back-end services, and database architecture with equal confidence.
                            I adapt quickly to new languages and paradigms, and I thrive in
                            collaborative environments where creative problem-solving drives results.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ══ SKILLS SECTION ══ */}
            <section className="skills-section">
                <div className="skills-inner">
                    <motion.div
                        className="skills-header"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        variants={fadeUp}
                    >
                        <span className="section-label mono">Toolkit</span>
                        <h2 className="section-heading">Technologies I Work With</h2>
                    </motion.div>

                    <div className="skills-groups">
                        {skillGroups.map((group) => (
                            <div key={group.category} className="skills-group">
                                <h3 className="skills-group-title mono">{group.category}</h3>
                                <motion.div
                                    className="skills-grid"
                                    variants={staggerContainer}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: "-60px" }}
                                >
                                    {group.skills.map((skill, index) => (
                                        <motion.div
                                            key={skill.name}
                                            className="skill-card"
                                            custom={index}
                                            variants={fadeUp}
                                        >
                                            <img
                                                src={skill.icon}
                                                alt={skill.name}
                                                className="skill-icon"
                                                width="40"
                                                height="40"
                                                loading="lazy"
                                            />
                                            <span className="skill-name">{skill.name}</span>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;