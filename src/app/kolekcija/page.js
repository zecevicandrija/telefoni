'use client';

import { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { FiFilter, FiCheck, FiX, FiArrowRight, FiSearch } from 'react-icons/fi';
import styles from './kolekcija.module.css';

// --- Hardcoded Data ---
const PHONES_DATA = [
    {
        id: 1,
        brand: 'Apple',
        model: 'iPhone 14 Pro Max',
        price: 1150,
        memory: '256GB',
        condition: 'Kao Novo',
        image: '/Assets/iphone1.png'
    },
    {
        id: 2,
        brand: 'Samsung',
        model: 'Galaxy S23 Ultra',
        price: 980,
        memory: '512GB',
        condition: 'Novo',
        image: '/Assets/s23.png'
    },
    {
        id: 3,
        brand: 'Xiaomi',
        model: '13 Pro',
        price: 750,
        memory: '256GB',
        condition: 'Odlično',
        image: '/Assets/iphone1.png'
    },
    {
        id: 4,
        brand: 'Apple',
        model: 'iPhone 13',
        price: 550,
        memory: '128GB',
        condition: 'Polovno',
        image: '/Assets/iphone1.png'
    },
    {
        id: 5,
        brand: 'Honor',
        model: 'Magic 5 Pro',
        price: 820,
        memory: '512GB',
        condition: 'Novo',
        image: '/Assets/iphone1.png'
    },
    {
        id: 6,
        brand: 'Huawei',
        model: 'P60 Pro',
        price: 890,
        memory: '256GB',
        condition: 'Odlično',
        image: '/Assets/s23.png'
    },
    {
        id: 7,
        brand: 'Apple',
        model: 'iPhone 15 Pro',
        price: 1200,
        memory: '1024GB',
        condition: 'Novo',
        image: '/Assets/iphone1.png'
    },
    {
        id: 8,
        brand: 'Samsung',
        model: 'Galaxy A54',
        price: 320,
        memory: '128GB',
        condition: 'Dobro',
        image: '/Assets/s23.png'
    },
];

const BRANDS = ['Apple', 'Samsung', 'Xiaomi', 'Huawei', 'Honor'];
const MEMORY_OPTIONS = ['64GB', '128GB', '256GB', '512GB', '1024GB'];
const CONDITIONS = ['Novo', 'Kao Novo', 'Odlično', 'Dobro', 'Polovno'];

export default function Kolekcija() {
    // --- States ---
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [priceRange, setPriceRange] = useState({ min: 0, max: 2000 });
    const [selectedMemory, setSelectedMemory] = useState([]);
    const [selectedCondition, setSelectedCondition] = useState([]);
    const [sortBy, setSortBy] = useState('default');

    // --- Scroll Parallax ---
    const { scrollY } = useScroll();
    const yHero = useTransform(scrollY, [0, 500], [0, 200]);
    const opacityHero = useTransform(scrollY, [0, 300], [1, 0]);

    // --- Filter Logic ---
    const handleBrandChange = (brand) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    };

    const handleMemoryChange = (mem) => {
        setSelectedMemory(prev =>
            prev.includes(mem) ? prev.filter(m => m !== mem) : [...prev, mem]
        );
    };

    const handleConditionChange = (cond) => {
        setSelectedCondition(prev =>
            prev.includes(cond) ? prev.filter(c => c !== cond) : [...prev, cond]
        );
    };

    const filteredPhones = useMemo(() => {
        return PHONES_DATA.filter(phone => {
            if (selectedBrands.length > 0 && !selectedBrands.includes(phone.brand)) return false;
            if (phone.price < priceRange.min || phone.price > priceRange.max) return false;
            if (selectedMemory.length > 0 && !selectedMemory.some(m => phone.memory.includes(m))) return false;
            if (selectedCondition.length > 0 && !selectedCondition.includes(phone.condition)) return false;
            return true;
        }).sort((a, b) => {
            if (sortBy === 'low-high') return a.price - b.price;
            if (sortBy === 'high-low') return b.price - a.price;
            return 0;
        });
    }, [selectedBrands, priceRange, selectedMemory, selectedCondition, sortBy]);

    return (
        <div className={styles.pageWrapper}>

            {/* --- Ambient Backgrounds --- */}
            <div className={styles.bgDecor}>
                <div className={styles.gridPattern}></div>
                <div className={styles.orb1}></div>
                <div className={styles.orb2}></div>
            </div>

            <div className={styles.mainContainer}>

                {/* --- Hero Section (Parallax) --- */}
                <motion.div
                    className={styles.heroSection}
                    style={{ y: yHero, opacity: opacityHero }}
                >
                    <motion.h1
                        className={styles.heroTitle}
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                    >
                        KOLEKCIJA <br /> UREDJAJA
                    </motion.h1>
                    <motion.div
                        className={styles.heroSubtitle}
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        Istraži premium ponudu verifikovanih telefona. <br />
                        Kvalitet koji se vidi, performanse koje se osećaju.
                    </motion.div>

                    <div className={styles.scrollIndicator}>
                        <span>SCROLL</span>
                        <div className={styles.line}></div>
                    </div>
                </motion.div>

                {/* --- Content Grid --- */}
                <div className={styles.contentGrid}>

                    {/* --- Sidebar (Sticky) --- */}
                    <aside className={styles.sidebar}>
                        <div className={styles.sectionTitle}>
                            <FiFilter /> FILTERI
                        </div>

                        {/* Brand */}
                        <div className={styles.filterGroup}>
                            <div className={styles.groupLabel}>Brend</div>
                            {BRANDS.map(brand => (
                                <label key={brand} className={styles.checkboxWrapper}>
                                    {brand}
                                    <input
                                        type="checkbox"
                                        checked={selectedBrands.includes(brand)}
                                        onChange={() => handleBrandChange(brand)}
                                    />
                                    <span className={styles.checkmark}></span>
                                </label>
                            ))}
                        </div>

                        {/* Price */}
                        <div className={styles.filterGroup}>
                            <div className={styles.groupLabel}>Cena (€)</div>
                            <div className={styles.sliderContainer}>
                                <input
                                    type="range"
                                    min="0"
                                    max="2000"
                                    value={priceRange.max}
                                    onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                                    className={styles.rangeInput}
                                />
                            </div>
                            <div className={styles.priceDisplay}>
                                <span>0€</span>
                                <span>{priceRange.max}€</span>
                            </div>
                        </div>

                        {/* Memory */}
                        <div className={styles.filterGroup}>
                            <div className={styles.groupLabel}>Memorija</div>
                            <div className={styles.tags}>
                                {MEMORY_OPTIONS.map(opt => (
                                    <div
                                        key={opt}
                                        onClick={() => handleMemoryChange(opt)}
                                        className={`${styles.tag} ${selectedMemory.includes(opt) ? styles.active : ''}`}
                                    >
                                        {opt}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Condition */}
                        <div className={styles.filterGroup}>
                            <div className={styles.groupLabel}>Stanje</div>
                            <div className={styles.tags}>
                                {CONDITIONS.map(cond => (
                                    <div
                                        key={cond}
                                        onClick={() => handleConditionChange(cond)}
                                        className={`${styles.tag} ${selectedCondition.includes(cond) ? styles.active : ''}`}
                                    >
                                        {cond}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Reset */}
                        <button
                            className={styles.tag}
                            style={{ width: '100%', textAlign: 'center', background: '#ffebee', color: '#ff4444', borderColor: '#ffcdd2' }}
                            onClick={() => {
                                setSelectedBrands([]);
                                setSelectedMemory([]);
                                setSelectedCondition([]);
                                setPriceRange({ min: 0, max: 2000 });
                            }}
                        >
                            Poništi sve
                        </button>
                    </aside>

                    {/* --- Product Feed --- */}
                    <section>

                        {/* Top Bar */}
                        <div className={styles.topBar}>
                            <span className={styles.resultsCount}>
                                {filteredPhones.length} REZULTATA
                            </span>
                            <select
                                className={styles.sortDropdown}
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="default">Sortiranje: Preporučeno</option>
                                <option value="low-high">Cena: Rastuća</option>
                                <option value="high-low">Cena: Opadajuća</option>
                            </select>
                        </div>

                        {/* Grid */}
                        <motion.div
                            className={styles.productsGrid}
                            layout
                        >
                            <AnimatePresence mode='popLayout'>
                                {filteredPhones.length > 0 ? (
                                    filteredPhones.map((phone, i) => (
                                        <PhoneCard key={phone.id} phone={phone} index={i} />
                                    ))
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className={styles.emptyState}
                                    >
                                        <FiSearch size={48} style={{ marginBottom: 20, opacity: 0.3 }} />
                                        <h3>Nema rezultata</h3>
                                        <p>Pokušaj da proširiš kriterijume pretrage.</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </section>

                </div>
            </div>
        </div>
    );
}

function PhoneCard({ phone, index }) {
    return (
        <Link href={`/kolekcija/${phone.id}`} style={{ textDecoration: 'none' }}>
            <motion.div
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={styles.card}
            >
                <div className={styles.cardInner}>
                    <div className={styles.overlayBadge}>
                        {phone.condition}
                    </div>

                    <div className={styles.imageFrame}>
                        <img src={phone.image} alt={phone.model} className={styles.phoneImg} />
                    </div>

                    <div className={styles.cardInfo}>
                        <span className={styles.cardBrand}>{phone.brand}</span>
                        <h3 className={styles.cardModel}>{phone.model}</h3>

                        <div className={styles.cardMeta}>
                            <span className={styles.metaBadge}>{phone.memory}</span>
                            <span className={styles.metaBadge}>Garancija 12mj</span>
                        </div>

                        <div className={styles.cardFooter}>
                            <div className={styles.priceTag}>{phone.price}€</div>
                            <button className={styles.actionBtn}>
                                <FiArrowRight size={24} />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
