'use client';

import { motion } from 'framer-motion';
import {
    FiMapPin,
    FiPhone,
    FiMail,
    FiClock,
    FiTruck,
    FiShoppingBag,
    FiAlertCircle,
    FiUsers
} from 'react-icons/fi';
import styles from './kontakt.module.css';

export default function Kontakt() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100, damping: 12 }
        }
    };

    return (
        <section className={styles.kontaktSection}>
            {/* --- Dynamic Background --- */}
            <div className={styles.bgGrid}></div>
            <motion.div
                className={styles.bgGlow}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className={styles.container}>
                {/* Header */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className={styles.badge}>
                        <span className={styles.badgeDot}></span>
                        Uvek tu za tebe
                    </div>
                    <h1 className={styles.title}>
                        KONTAKTIRAJ <br />
                        <span className={styles.gradientText}>TEHNOKRUG</span>
                    </h1>
                    <p className={styles.subtitle}>
                        Imaš pitanje? Želiš da prodaš ili kupiš uređaj? Javi nam se -
                        naš tim je spreman da ti pomogne.
                    </p>
                </motion.div>

                {/* Contact Cards Grid */}
                <motion.div
                    className={styles.cardsGrid}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Lokacija Card */}
                    <motion.div variants={itemVariants} className={styles.contactCard}>
                        <div className={styles.cardIcon}>
                            <FiMapPin />
                        </div>
                        <h3 className={styles.cardTitle}>Lokacija</h3>
                        <p className={styles.cardText}>
                            Bulevar Kralja Aleksandra 123<br />
                            11000 Beograd, Srbija
                        </p>
                        <a
                            href="https://maps.google.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.cardLink}
                        >
                            Otvori u mapi →
                        </a>
                    </motion.div>

                    {/* Telefon Card */}
                    <motion.div variants={itemVariants} className={styles.contactCard}>
                        <div className={styles.cardIcon}>
                            <FiPhone />
                        </div>
                        <h3 className={styles.cardTitle}>Telefon</h3>
                        <p className={styles.cardText}>
                            <a href="tel:+381601234567">+381 60 123 4567</a>
                        </p>
                        <p className={styles.cardSubtext}>
                            Pozovi nas za brzu pomoć
                        </p>
                    </motion.div>

                    {/* Radno Vreme Card */}
                    <motion.div variants={itemVariants} className={styles.contactCard}>
                        <div className={styles.cardIcon}>
                            <FiClock />
                        </div>
                        <h3 className={styles.cardTitle}>Radno Vreme</h3>
                        <div className={styles.scheduleList}>
                            <div className={styles.scheduleItem}>
                                <span>Ponedeljak - Petak</span>
                                <span>09:00 - 20:00</span>
                            </div>
                            <div className={styles.scheduleItem}>
                                <span>Subota</span>
                                <span>10:00 - 18:00</span>
                            </div>
                            <div className={styles.scheduleItem}>
                                <span>Nedelja</span>
                                <span className={styles.closed}>Zatvoreno</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Parking Card */}
                    <motion.div variants={itemVariants} className={styles.contactCard}>
                        <div className={styles.cardIcon}>
                            <FiTruck />
                        </div>
                        <h3 className={styles.cardTitle}>Parking</h3>
                        <p className={styles.cardText}>
                            Besplatan parking za kupce
                        </p>
                        <p className={styles.cardSubtext}>
                            5 parking mesta ispred lokala.<br />
                            Javni parking 50m od nas.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Email Section */}
                <motion.div
                    className={styles.emailSection}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                >
                    <h2 className={styles.sectionTitle}>
                        <FiMail className={styles.sectionIcon} />
                        Email Kontakt
                    </h2>
                    <p className={styles.sectionSubtitle}>
                        Izaberi pravi email za tvoj upit - odgovaramo u roku od 24h
                    </p>

                    <div className={styles.emailGrid}>
                        {/* Prodaja */}
                        <motion.div
                            className={styles.emailCard}
                            whileHover={{ scale: 1.02, y: -5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className={styles.emailIconWrapper}>
                                <FiShoppingBag />
                            </div>
                            <div className={styles.emailContent}>
                                <h4>Prodaja</h4>
                                <p>Za kupovinu i ponude</p>
                                <a href="mailto:prodaja@tehnokrug.rs">prodaja@tehnokrug.rs</a>
                            </div>
                        </motion.div>

                        {/* Reklamacija */}
                        <motion.div
                            className={styles.emailCard}
                            whileHover={{ scale: 1.02, y: -5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className={`${styles.emailIconWrapper} ${styles.iconOrange}`}>
                                <FiAlertCircle />
                            </div>
                            <div className={styles.emailContent}>
                                <h4>Reklamacije</h4>
                                <p>Garancija i povrat</p>
                                <a href="mailto:reklamacije@tehnokrug.rs">reklamacije@tehnokrug.rs</a>
                            </div>
                        </motion.div>

                        {/* Saradnja */}
                        <motion.div
                            className={styles.emailCard}
                            whileHover={{ scale: 1.02, y: -5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className={`${styles.emailIconWrapper} ${styles.iconPurple}`}>
                                <FiUsers />
                            </div>
                            <div className={styles.emailContent}>
                                <h4>Saradnja</h4>
                                <p>Poslovne ponude</p>
                                <a href="mailto:saradnja@tehnokrug.rs">saradnja@tehnokrug.rs</a>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    className={styles.ctaBox}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                >
                    <div className={styles.ctaContent}>
                        <h3>Želiš da prodaš svoj uređaj?</h3>
                        <p>Dođi kod nas ili nas pozovi - procena je besplatna i traje samo 5 minuta!</p>
                    </div>
                    <button className={styles.ctaButton}>
                        <span>PRODAJ UREĐAJ</span>
                        <div className={styles.btnGlow}></div>
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
