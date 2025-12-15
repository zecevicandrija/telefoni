'use client';

export const runtime = 'edge';

import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    FiArrowLeft,
    FiShoppingCart,
    FiCpu,
    FiHardDrive,
    FiSmartphone,
    FiBattery,
    FiCheck,
    FiShield,
    FiTruck,
    FiRefreshCw,
    FiCreditCard,
    FiPackage,
    FiAlertCircle,
    FiInfo,
    FiClock,
    FiCheckCircle
} from 'react-icons/fi';
import styles from './detalji.module.css';

// Components

// --- Hardcoded Data (Same as collection page) ---
const PHONES_DATA = [
    {
        id: 1,
        brand: 'Apple',
        model: 'iPhone 14 Pro Max',
        price: 1150,
        oldPrice: 1299,
        memory: '256GB',
        condition: 'Kao Novo',
        image: '/Assets/iphone1.png',
        cpu: 'A16 Bionic',
        display: '6.7" Super Retina XDR',
        battery: '4323 mAh',
        camera: '48MP + 12MP + 12MP',
        description: 'Najnoviji Apple flagship sa revolucionarnim Dynamic Island-om, ProMotion ekranom i najsnažnijim čipom u industriji.'
    },
    {
        id: 2,
        brand: 'Samsung',
        model: 'Galaxy S23 Ultra',
        price: 980,
        oldPrice: 1199,
        memory: '512GB',
        condition: 'Novo',
        image: '/Assets/s23.png',
        cpu: 'Snapdragon 8 Gen 2',
        display: '6.8" Dynamic AMOLED 2X',
        battery: '5000 mAh',
        camera: '200MP + 12MP + 10MP + 10MP',
        description: 'Samsung-ov ultimativni flagship sa S Pen-om, 200MP kamerom i neverovatnim performansama za produktivnost i gaming.'
    },
    {
        id: 3,
        brand: 'Xiaomi',
        model: '13 Pro',
        price: 750,
        oldPrice: 899,
        memory: '256GB',
        condition: 'Odlično',
        image: '/Assets/iphone1.png',
        cpu: 'Snapdragon 8 Gen 2',
        display: '6.73" LTPO AMOLED',
        battery: '4820 mAh',
        camera: '50MP Leica Triple',
        description: 'Xiaomi flagship sa Leica optikom, keramičkim tijelom i brzim punjenjem od 120W.'
    },
    {
        id: 4,
        brand: 'Apple',
        model: 'iPhone 13',
        price: 550,
        oldPrice: 699,
        memory: '128GB',
        condition: 'Polovno',
        image: '/Assets/iphone1.png',
        cpu: 'A15 Bionic',
        display: '6.1" Super Retina XDR',
        battery: '3240 mAh',
        camera: '12MP + 12MP',
        description: 'Provereni Apple kvalitet sa sjajnom kamerom i efikasnim čipom. Idealan za svakodnevnu upotrebu.'
    },
    {
        id: 5,
        brand: 'Honor',
        model: 'Magic 5 Pro',
        price: 820,
        oldPrice: 999,
        memory: '512GB',
        condition: 'Novo',
        image: '/Assets/iphone1.png',
        cpu: 'Snapdragon 8 Gen 2',
        display: '6.81" LTPO OLED',
        battery: '5100 mAh',
        camera: '50MP Triple',
        description: 'Honor flagship sa naprednom AI fotografijom i ultra-brzim punjenjem.'
    },
    {
        id: 6,
        brand: 'Huawei',
        model: 'P60 Pro',
        price: 890,
        oldPrice: 1099,
        memory: '256GB',
        condition: 'Odlično',
        image: '/Assets/s23.png',
        cpu: 'Qualcomm Snapdragon 8+ Gen 1',
        display: '6.67" LTPO OLED',
        battery: '4815 mAh',
        camera: '48MP Variable Aperture',
        description: 'Huawei-jev fotografski šampion sa varijabilnim otvorom blende i XMAGE sistemom.'
    },
    {
        id: 7,
        brand: 'Apple',
        model: 'iPhone 15 Pro',
        price: 1200,
        oldPrice: 1399,
        memory: '1024GB',
        condition: 'Novo',
        image: '/Assets/iphone1.png',
        cpu: 'A17 Pro',
        display: '6.1" Super Retina XDR',
        battery: '3274 mAh',
        camera: '48MP + 12MP + 12MP',
        description: 'Najnovija Apple generacija sa titanijumskim okvirom, USB-C i Action Button-om.'
    },
    {
        id: 8,
        brand: 'Samsung',
        model: 'Galaxy A54',
        price: 320,
        oldPrice: 449,
        memory: '128GB',
        condition: 'Dobro',
        image: '/Assets/s23.png',
        cpu: 'Exynos 1380',
        display: '6.4" Super AMOLED',
        battery: '5000 mAh',
        camera: '50MP + 12MP + 5MP',
        description: 'Odličan mid-range telefon sa premium dizajnom i dugotrajnom baterijom.'
    },
];

export default function PhoneDetailPage() {
    const params = useParams();
    const phoneId = parseInt(params.id);

    const phone = useMemo(() => {
        return PHONES_DATA.find(p => p.id === phoneId);
    }, [phoneId]);

    if (!phone) {
        return (
            <div className={styles.pageWrapper}>
                <Navbar />
                <div className={styles.mainContainer} style={{ textAlign: 'center', paddingTop: '200px' }}>
                    <h1>Telefon nije pronađen</h1>
                    <Link href="/kolekcija" className={styles.backLink}>
                        <FiArrowLeft /> Nazad na kolekciju
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    const specs = [
        { icon: <FiCpu size={24} />, label: 'Procesor', value: phone.cpu },
        { icon: <FiSmartphone size={24} />, label: 'Ekran', value: phone.display },
        { icon: <FiHardDrive size={24} />, label: 'Memorija', value: phone.memory },
        { icon: <FiBattery size={24} />, label: 'Baterija', value: phone.battery },
    ];

    return (
        <div className={styles.pageWrapper}>

            {/* --- Ambient Backgrounds --- */}
            <div className={styles.bgDecor}>
                <div className={styles.gridPattern}></div>
                <div className={styles.orb1}></div>
                <div className={styles.orb2}></div>
            </div>

            <div className={styles.mainContainer}>

                {/* --- Back Link --- */}
                <Link href="/kolekcija" className={styles.backLink}>
                    <FiArrowLeft /> Nazad na kolekciju
                </Link>

                {/* ===== Hero Section ===== */}
                <section className={styles.heroSection}>

                    {/* --- Left: Product Visual --- */}
                    <motion.div
                        className={styles.productVisual}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className={styles.circleBackdrop}></div>
                        <img src={phone.image} alt={phone.model} className={styles.productImage} />

                        <motion.div
                            className={`${styles.floatingBadge} ${styles.badgeTop}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            {phone.camera}
                        </motion.div>
                        <motion.div
                            className={`${styles.floatingBadge} ${styles.badgeBottom}`}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                        >
                            {phone.cpu}
                        </motion.div>
                    </motion.div>

                    {/* --- Right: Product Info --- */}
                    <motion.div
                        className={styles.productInfo}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className={styles.brandName}>{phone.brand}</span>
                        <h1 className={styles.modelName}>{phone.model}</h1>

                        <div className={styles.conditionBadge}>
                            <FiCheck /> {phone.condition}
                        </div>

                        <p style={{ color: '#555', lineHeight: 1.6 }}>{phone.description}</p>

                        <div className={styles.priceSection}>
                            <span className={styles.currentPrice}>{phone.price}€</span>
                            {phone.oldPrice && <span className={styles.oldPrice}>{phone.oldPrice}€</span>}
                        </div>

                        <motion.button
                            className={styles.ctaButton}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <FiShoppingCart size={20} />
                            PORUČI SADA
                            <div className={styles.ctaGlow}></div>
                        </motion.button>
                    </motion.div>
                </section>

                {/* ===== Specs Section ===== */}
                <section className={styles.specsSection}>
                    <div className={styles.sectionHeader}>
                        <FiCpu size={24} />
                        <h2 className={styles.sectionTitle}>SPECIFIKACIJE</h2>
                    </div>

                    <div className={styles.specsGrid}>
                        {specs.map((spec, index) => (
                            <motion.div
                                key={spec.label}
                                className={styles.specCard}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className={styles.specIcon}>{spec.icon}</div>
                                <span className={styles.specLabel}>{spec.label}</span>
                                <span className={styles.specValue}>{spec.value}</span>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ===== Warranty Section ===== */}
                <motion.section
                    className={styles.warrantySection}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className={styles.warrantyGlow}></div>
                    <div className={styles.warrantyContent}>
                        <div className={styles.warrantyText}>
                            <h2>GARANCIJA KOJA <br />ŠTITI TVOJU KUPOVINU</h2>
                            <p>
                                Svaki uređaj u našoj kolekciji prolazi rigoroznu proveru kvaliteta.
                                Dobijate pisanu garanciju sa punom podrškom našeg tima.
                            </p>

                            <div className={styles.warrantyFeatures}>
                                <div className={styles.warrantyFeature}>
                                    <div className={styles.featureIcon}><FiShield size={20} /></div>
                                    <span>Pisana garancija na sve komponente</span>
                                </div>
                                <div className={styles.warrantyFeature}>
                                    <div className={styles.featureIcon}><FiTruck size={20} /></div>
                                    <span>Besplatna dostava širom Srbije</span>
                                </div>
                                <div className={styles.warrantyFeature}>
                                    <div className={styles.featureIcon}><FiRefreshCw size={20} /></div>
                                    <span>Pravo na zamenu u roku od 14 dana</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.warrantyVisual}>
                            <motion.div
                                className={styles.warrantyBadge}
                                animate={{ rotate: [0, 5, -5, 0] }}
                                transition={{ duration: 6, repeat: Infinity }}
                            >
                                <span className={styles.warrantyNumber}>12</span>
                                <span className={styles.warrantyLabel}>Meseci</span>
                            </motion.div>
                        </div>
                    </div>
                </motion.section>

                {/* ===== Availability Banner ===== */}
                <motion.div
                    className={styles.availabilityBanner}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className={styles.availabilityIcon}>
                        <FiCheckCircle />
                    </div>
                    <div className={styles.availabilityText}>
                        <h4>NA STANJU - POŽURI I PORUČI!</h4>
                        <p>Već sutra je na tvojoj adresi ili ga možeš odmah preuzeti kod nas.</p>
                    </div>
                </motion.div>

                {/* ===== Info Sections ===== */}
                <section className={styles.infoSection}>
                    <div className={styles.infoGrid}>

                        {/* Dostava */}
                        <motion.div
                            className={styles.infoCard}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.infoCardHeader}>
                                <div className={`${styles.infoCardIcon} ${styles.blue}`}>
                                    <FiTruck />
                                </div>
                                <h3 className={styles.infoCardTitle}>Dostava</h3>
                            </div>
                            <div className={styles.infoCardContent}>
                                <p>
                                    <strong>Već sutra na tvojoj adresi</strong> ili možeš odmah preuzeti kod nas
                                    (detalji u porudžbini).
                                </p>
                            </div>
                        </motion.div>

                        {/* Garancija */}
                        <motion.div
                            className={styles.infoCard}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className={styles.infoCardHeader}>
                                <div className={`${styles.infoCardIcon} ${styles.green}`}>
                                    <FiShield />
                                </div>
                                <h3 className={styles.infoCardTitle}>Garancija</h3>
                            </div>
                            <div className={styles.infoCardContent}>
                                <p>
                                    Naravno, <strong>fiskalni račun i 12 meseci garancije</strong>.
                                    Nema razloga za brigu!
                                </p>
                            </div>
                        </motion.div>

                        {/* Načini Plaćanja */}
                        <motion.div
                            className={styles.infoCard}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className={styles.infoCardHeader}>
                                <div className={`${styles.infoCardIcon} ${styles.purple}`}>
                                    <FiCreditCard />
                                </div>
                                <h3 className={styles.infoCardTitle}>Načini Plaćanja</h3>
                            </div>
                            <div className={styles.infoCardContent}>
                                <p>Možeš platiti <strong>gotovinom, pouzećem, karticom, čekovima, preko firme ili na rate</strong>.</p>
                                <div className={styles.paymentMethods}>
                                    <div className={styles.paymentMethod}>
                                        <span className={styles.paymentNumber}>1</span>
                                        <span>Gotovina / Pouzećem</span>
                                    </div>
                                    <div className={styles.paymentMethod}>
                                        <span className={styles.paymentNumber}>2</span>
                                        <span>Karticom i/ili na rate (moguće samo u radnji)</span>
                                    </div>
                                    <div className={styles.paymentMethod}>
                                        <span className={styles.paymentNumber}>3</span>
                                        <span>Bankovni prenos / Faktura</span>
                                    </div>
                                </div>
                                <div className={styles.smallNote}>
                                    *Na rate već od 3500 rsd/mesečno (moguće samo uz lično preuzimanje, Banca Intesa korisnici).<br />
                                    **Iskazana cena važi za gotovinsko, online i plaćanje pouzećem.
                                </div>
                            </div>
                        </motion.div>

                        {/* Šta je u kutiji */}
                        <motion.div
                            className={styles.infoCard}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className={styles.infoCardHeader}>
                                <div className={`${styles.infoCardIcon} ${styles.orange}`}>
                                    <FiPackage />
                                </div>
                                <h3 className={styles.infoCardTitle}>Šta je u kutiji</h3>
                            </div>
                            <div className={styles.infoCardContent}>
                                <p>Uređaj dolazi u <strong>tehnoKrug kutiji</strong> sa kablom za punjenje.</p>
                                <div className={styles.boxContents}>
                                    <div className={styles.boxItem}>
                                        <FiSmartphone size={16} /> Uređaj
                                    </div>
                                    <div className={styles.boxItem}>
                                        <FiPackage size={16} /> tehnoKrug kutija
                                    </div>
                                    <div className={styles.boxItem}>
                                        <FiBattery size={16} /> Kabl za punjenje
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Stanje Uređaja - Full Width */}
                        <motion.div
                            className={`${styles.infoCard} ${styles.conditionCard}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className={styles.infoCardHeader}>
                                <div className={`${styles.infoCardIcon} ${styles.cyan}`}>
                                    <FiInfo />
                                </div>
                                <h3 className={styles.infoCardTitle}>Stanje Uređaja: {phone.condition}</h3>
                            </div>
                            <div className={styles.infoCardContent}>
                                <p>
                                    Ovaj uređaj ima umerene tragove korišćenja. Detaljno je testiran,
                                    <strong> sve funkcije na ovom uređaju rade</strong> i ni jedna komponenta nije polomljena.
                                </p>
                                <div className={styles.conditionDetails}>
                                    <div className={`${styles.conditionItem} ${styles.success}`}>
                                        <FiCheckCircle color="#00c864" />
                                        <span>Battery Health: 83%</span>
                                    </div>
                                    <div className={`${styles.conditionItem} ${styles.warning}`}>
                                        <FiAlertCircle color="#ff9600" />
                                        <span>Zamenski ekran</span>
                                    </div>
                                    <div className={`${styles.conditionItem} ${styles.warning}`}>
                                        <FiAlertCircle color="#ff9600" />
                                        <span>Vidni tragovi na kućištu</span>
                                    </div>
                                </div>
                                <p style={{ marginTop: '1.5rem' }}>
                                    Više informacija o različitim stanjima uređaja možeš pogledati <a href="#" className={styles.infoLink}>ovde</a>.
                                </p>
                            </div>
                        </motion.div>

                        {/* Možeš da se predomisliš */}
                        <motion.div
                            className={styles.infoCard}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            style={{ gridColumn: '1 / -1' }}
                        >
                            <div className={styles.infoCardHeader}>
                                <div className={`${styles.infoCardIcon} ${styles.green}`}>
                                    <FiRefreshCw />
                                </div>
                                <h3 className={styles.infoCardTitle}>Možeš da se predomisliš</h3>
                            </div>
                            <div className={styles.infoCardContent}>
                                <p>
                                    Imaš <strong>14 dana</strong> da vratiš uređaj ukoliko nisi zadovoljan.
                                </p>
                            </div>
                        </motion.div>

                    </div>

                    {/* Specifikacija link */}
                    <p style={{ marginTop: '2rem', color: '#666' }}>
                        Više informacija o ovom modelu možeš naći <a href="#" className={styles.infoLink}>ovde</a>.
                    </p>

                    {/* Disclaimer */}
                    <div className={styles.disclaimer}>
                        <p>
                            <strong>Napomena:</strong> tehnoKrug se trudi da slike uređaja budu odgovarajuće ali ne može
                            garantovati da su apsolutno tačne. Sve cene su sa uračunatim PDV-om.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}
