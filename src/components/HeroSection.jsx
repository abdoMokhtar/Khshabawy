import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../assets/hero.png';

const HeroSection = () => {
    return (
        <section id="hero" style={styles.section}>
            <div style={styles.overlay}></div>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                style={styles.content}
            >
                <h1 style={styles.title}>لمسة فخامة.. من قلب الطبيعة</h1>
                <p style={styles.subtitle}>تصاميم أثاث عصرية تجمع بين الدفء والجودة لتعكس ذوقك الرفيع.</p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={styles.button}
                >
                    <a href="#products">تسوق الآن</a>
                </motion.button>
            </motion.div>
        </section>
    );
};

const styles = {
    section: {
        height: '100vh',
        backgroundImage: `url(${heroImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        textAlign: 'center',
        color: '#fff',
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    content: {
        position: 'relative',
        zIndex: 1,
        maxWidth: '800px',
        padding: '20px',
    },
    title: {
        fontSize: '3.5rem',
        marginBottom: '1rem',
        fontWeight: '900',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
    },
    subtitle: {
        fontSize: '1.5rem',
        marginBottom: '2rem',
        textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
    },
    button: {
        padding: '1rem 3rem',
        fontSize: '1.2rem',
        backgroundColor: 'var(--color-accent)',
        color: 'var(--color-text)',
        border: 'none',
        borderRadius: '50px',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(212, 175, 55, 0.4)',
    },
};

export default HeroSection;
