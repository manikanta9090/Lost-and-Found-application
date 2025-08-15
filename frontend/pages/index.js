import { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import styles from '../styles/Home.module.css';

export default function Home() {
    const [items, setItems] = useState([]);
    const [filters, setFilters] = useState({
        type: '',
        itemType: '',
        startDate: '',
        endDate: ''
    });

    useEffect(() => {
        loadItems();
    }, []);

    const loadItems = async () => {
        try {
            const params = new URLSearchParams();
            if (filters.type) params.append('type', filters.type);
            if (filters.itemType) params.append('itemType', filters.itemType);
            if (filters.startDate) params.append('startDate', filters.startDate);
            if (filters.endDate) params.append('endDate', filters.endDate);

            const res = await fetch(`/api/items?${params.toString()}`);
            const data = await res.json();
            setItems(data);
        } catch (error) {
            console.error('Error loading items:', error);
        }
    };

    return (
        <div className={styles.container}>
            <Head>
                <title>Lost & Found - Home</title>
                <meta name="description" content="Find your lost items or report found items" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <Navbar />

            <main className={styles.main}>
                <h1 className={styles.title}>Lost & Found</h1>

                <div className={styles.filterSection}>
                    <h2>Filter Items</h2>
                    <div className={styles.filterGrid}>
                        <select
                            value={filters.type}
                            onChange={(e) => setFilters({...filters, type: e.target.value})}
                        >
                            <option value="">All Types</option>
                            <option value="lost">Lost</option>
                            <option value="found">Found</option>
                        </select>

                        <input
                            type="text"
                            placeholder="Item Type"
                            value={filters.itemType}
                            onChange={(e) => setFilters({...filters, itemType: e.target.value})}
                        />

                        <input
                            type="date"
                            value={filters.startDate}
                            onChange={(e) => setFilters({...filters, startDate: e.target.value})}
                        />

                        <input
                            type="date"
                            value={filters.endDate}
                            onChange={(e) => setFilters({...filters, endDate: e.target.value})}
                        />

                        <button onClick={loadItems} className={styles.filterBtn}>
                            Filter
                        </button>
                    </div>
                </div>

                <div className={styles.itemsGrid}>
                    {items.map((item) => (
                        <div key={item._id} className={styles.itemCard}>
                            <h3>{item.title}</h3>
                            <p className={styles.itemType}>{item.itemType}</p>
                            <p className={styles.description}>{item.description}</p>
                            <div className={styles.itemMeta}>
                                <span className={`${styles.badge} ${styles[item.type]}`}>
                                    {item.type}
                                </span>
                                <span className={styles.date}>
                                    {new Date(item.date).toLocaleDateString()}
                                </span>
                            </div>
                            {item.contact && (
                                <p className={styles.contact}>Contact: {item.contact}</p>
                            )}
                            {item.user && (
                                <p className={styles.user}>Posted by: {item.user.name}</p>
                            )}
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}