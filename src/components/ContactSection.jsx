import React from 'react';
import { motion } from 'framer-motion';

const ContactSection = () => {
    return (
        <section id="contact" style={styles.section}>
            <div style={styles.container}>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    style={styles.info}
                >
                    <h2 style={styles.header}>تواصل معنا</h2>
                    <p style={styles.text}>نحن هنا لمساعدتك في اختيار الأثاث الأنسب لمنزلك. تواصل معنا لأي استفسار.</p>
                    <ul style={styles.list}>
                        <li>📍 القاهرة، مصر</li>
                        <li>📞 0123456789</li>
                        <li>📧 info@khashabawy.com</li>
                    </ul>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    style={styles.formContainer}
                >
                    <form style={styles.form}>
                        <input type="text" placeholder="الاسم" style={styles.input} />
                        <input type="email" placeholder="البريد الإلكتروني" style={styles.input} />
                        <textarea placeholder="رسالتك" rows="5" style={styles.input}></textarea>
                        <button type="submit" style={styles.button}>إرسال</button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

const styles = {
    section: {
        padding: '5rem 5%',
        backgroundColor: 'var(--color-light)',
    },
    container: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '2rem',
    },
    info: {
        flex: '1 1 400px',
    },
    header: {
        fontSize: '2.5rem',
        color: 'var(--color-primary)',
        marginBottom: '1rem',
    },
    text: {
        fontSize: '1.1rem',
        marginBottom: '2rem',
        lineHeight: '1.6',
    },
    list: {
        fontSize: '1.1rem',
        lineHeight: '2',
    },
    formContainer: {
        flex: '1 1 400px',
        backgroundColor: '#fff',
        padding: '2rem',
        borderRadius: '15px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    input: {
        padding: '1rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '1rem',
        fontFamily: 'inherit',
    },
    button: {
        padding: '1rem',
        backgroundColor: 'var(--color-primary)',
        color: '#fff',
        borderRadius: '8px',
        fontSize: '1rem',
        fontWeight: 'bold',
        transition: 'background 0.3s',
    },
};

export default ContactSection;
