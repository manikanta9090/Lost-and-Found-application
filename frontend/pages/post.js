import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import styles from '../styles/Post.module.css';

export default function Post() {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        type: '',
        itemType: '',
        contact: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const token = localStorage.getItem('token');
        if (!token) {
            setError('Please login to post items');
            setLoading(false);
            return;
        }

        try {
            const res = await fetch('/api/items', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                router.push('/');
            } else {
                setError(data.message || 'Failed to create post');
            }
        } catch (error) {
            setError('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className={styles.container}>
            <Head>
                <title>Post Item - Lost & Found</title>
                <meta name="description" content="Post a lost or found item" />
            </Head>

            <Navbar />

            <main className={styles.main}>
                <div className={styles.postCard}>
                    <h1>Post Lost/Found Item</h1>

                    {error && <div className={styles.error}>{error}</div>}

                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label htmlFor="title">Title</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                className={styles.input}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                className={styles.textarea}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="type">Type</label>
                            <select
                                id="type"
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                required
                                className={styles.select}
                            >
                                <option value="">Select Type</option>
                                <option value="lost">Lost</option>
                                <option value="found">Found</option>
                            </select>
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="itemType">Item Type</label>
                            <input
                                type="text"
                                id="itemType"
                                name="itemType"
                                value={formData.itemType}
                                onChange={handleChange}
                                required
                                className={styles.input}
                                placeholder="e.g., ID card, book, phone"
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="contact">Contact (Optional)</label>
                            <input
                                type="text"
                                id="contact"
                                name="contact"
                                value={formData.contact}
                                onChange={handleChange}
                                className={styles.input}
                                placeholder="Phone number or email"
                            />
                        </div>

                        <button
                            type="submit"
                            className={styles.submitBtn}
                            disabled={loading}
                        >
                            {loading ? 'Posting...' : 'Post Item'}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
}