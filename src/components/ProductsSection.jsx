import React from 'react';
import { motion } from 'framer-motion';
import chairImg from '../assets/chair.png';
import tableImg from '../assets/table.png';
import cabinetImg from '../assets/cabinet.png';

const products = [
    { id: 1, name: 'كرسي مودرن', price: '1500 ج.م', img: chairImg },
    { id: 2, name: 'طاولة قهوة بلوط', price: '3200 ج.م', img: tableImg },
    { id: 3, name: 'وحدة تلفاز خشب جوز', price: '5800 ج.م', img: cabinetImg },
];

const ProductsSection = () => {
    return (
        <section id="products" style={styles.section}>
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                style={styles.header}
            >
                أحدث المنتجات
            </motion.h2>
            <div style={styles.grid}>
                {products.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                        whileHover={{ y: -10 }}
                        style={styles.card}
                    >
                        <div style={styles.imgContainer}>
                            <img src={product.img} alt={product.name} style={styles.img} />
                        </div>
                        <div style={styles.info}>
                            <h3 style={styles.name}>{product.name}</h3>
                            <p style={styles.price}>{product.price}</p>
                            <button style={styles.button}>أضف للسلة</button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

const styles = {
    section: {
        padding: '5rem 5%',
        backgroundColor: 'var(--color-bg)',
    },
    header: {
        textAlign: 'center',
        marginBottom: '3rem',
        fontSize: '2.5rem',
        color: 'var(--color-primary)',
        fontWeight: 'bold',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: '15px',
        overflow: 'hidden',
        boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
    },
    imgContainer: {
        height: '250px',
        overflow: 'hidden',
        backgroundColor: '#f9f9f9',
    },
    img: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    info: {
        padding: '1.5rem',
        textAlign: 'center',
    },
    name: {
        fontSize: '1.4rem',
        marginBottom: '0.5rem',
        color: 'var(--color-text)',
    },
    price: {
        color: 'var(--color-secondary)',
        fontWeight: 'bold',
        fontSize: '1.2rem',
        marginBottom: '1rem',
    },
    button: {
        padding: '0.5rem 1.5rem',
        borderRadius: '25px',
        border: '2px solid var(--color-primary)',
        backgroundColor: 'transparent',
        color: 'var(--color-primary)',
        fontWeight: 'bold',
        transition: 'all 0.3s',
    },
};

export default ProductsSection;
