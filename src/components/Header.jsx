import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            style={styles.header}
        >
            <div style={styles.logo}>خشباوي</div>
            <nav>
                <ul style={styles.navList}>
                    <li><a href="#hero" style={styles.navLink}>الرئيسية</a></li>
                    <li><a href="#products" style={styles.navLink}>منتجاتنا</a></li>
                    <li><a href="#contact" style={styles.navLink}>تواصل معنا</a></li>
                </ul>
            </nav>
        </motion.header>
    );
};

const styles = {
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 5%',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        position: 'fixed',
        width: '100%',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    logo: {
        fontSize: '2rem',
        fontWeight: '900',
        color: 'var(--color-primary)',
    },
    navList: {
        display: 'flex',
        gap: '2rem',
    },
    navLink: {
        fontWeight: '700',
        color: 'var(--color-text)',
        transition: 'color 0.3s',
    },
};

export default Header;
