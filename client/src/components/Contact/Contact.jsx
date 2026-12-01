import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faDev, faThreads } from '@fortawesome/free-brands-svg-icons';
import { faCheck, faCopy, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import './Contact.scss';

const EMAIL_ADDRESS = 'nathan@hannon.me';

const socialLinks = [
    { icon: faGithub, href: 'https://github.com/NathanHannon', label: 'GitHub', className: 'social-github' },
    { icon: faLinkedin, href: 'https://www.linkedin.com/in/nathan-hannon', label: 'LinkedIn', className: 'social-linkedin' },
    { icon: faDev, href: 'https://dev.to/nathanhannon', label: 'Dev.to', className: 'social-dev' },
    { icon: faThreads, href: 'https://www.threads.com/@nate.hannon', label: 'Threads', className: 'social-threads' },
];

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    }),
};

const Contact = () => {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL_ADDRESS);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${EMAIL_ADDRESS}`;
        }
    };

    return (
        <div className="contactPage">
            <Helmet>
                <title>Nathan Hannon | Contact</title>
            </Helmet>

            <section className="contact-hero">
                <motion.div
                    className="contact-hero-inner"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                >
                    <span className="section-label mono">Connect</span>
                    <h1 className="contact-title">Let's Work Together</h1>
                    <p className="contact-subtitle">
                        Have a project in mind, a role to discuss, or just want to say hello?
                        Reach out directly by email or find me across the web.
                    </p>
                </motion.div>
            </section>

            <section className="contact-content">
                <motion.div
                    className="contact-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
                >
                    <div className="contact-email">
                        <FontAwesomeIcon icon={faEnvelope} className="contact-email-icon" aria-hidden="true" />
                        <a href={`mailto:${EMAIL_ADDRESS}`} className="contact-email-link">
                            {EMAIL_ADDRESS}
                        </a>
                        <button
                            type="button"
                            className={`contact-copy-btn ${copied ? 'is-copied' : ''}`}
                            onClick={handleCopyEmail}
                            aria-label="Copy email address to clipboard"
                        >
                            <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
                            <span>{copied ? 'Copied' : 'Copy'}</span>
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    className="social-grid"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.08, delayChildren: 0.25 },
                        },
                    }}
                >
                    {socialLinks.map((link, i) => (
                        <motion.a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            title={`${link.label} Profile`}
                            className={`social-link ${link.className}`}
                            variants={fadeUp}
                            custom={i}
                            whileHover={{ y: -4 }}
                        >
                            <FontAwesomeIcon icon={link.icon} className="social-icon" />
                            <span className="social-name">{link.label}</span>
                        </motion.a>
                    ))}
                </motion.div>
            </section>
        </div>
    );
};

export default Contact;