import React from 'react';

const Footer = () => {
    return (
        <footer style={styles.footer}>
            <p>© 2024 خشباوي. جميع الحقوق محفوظة.</p>
        </footer>
    );
};

const styles = {
    footer: {
        backgroundColor: 'var(--color-text)',
        color: '#fff',
        textAlign: 'center',
        padding: '1.5rem',
        marginTop: 'auto',
    },
};

export default Footer;
