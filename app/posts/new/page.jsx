"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./newPost.module.css";

export default function NewPostPage() {
    const router = useRouter();

    const [form, setForm] = useState({
        title: "",
        slug: "",
        author: "",
        content: "",
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            const response = await fetch("/api/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error ||
                    data.message ||
                    "Failed to create post"
                );
            }

            router.push("/posts");
            router.refresh();

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className={styles.container}>

            {/* Navigation Bar */}
            <nav className={styles.navbar}>
                <Link href="/" className={styles.logo}>
                    PostSpace<span>.</span>
                </Link>

                <div className={styles.navLinks}>
                    <Link href="/">Home</Link>

                    <Link
                        href="/posts"
                        className={styles.activeLink}
                    >
                        Posts
                    </Link>

                    <Link href="/profile">
                        My Profile
                    </Link>
                </div>
            </nav>

            {/* Page Header */}
            <section className={styles.hero}>

                <Link
                    href="/posts"
                    className={styles.backLink}
                >
                    ← Back to Posts
                </Link>

                <h1>
                    Create New Post<span>.</span>
                </h1>

                <p>
                    Turn your thoughts into something
                    worth sharing.
                </p>

            </section>

            {/* Form Section */}
            <section className={styles.formSection}>

                <div className={styles.formCard}>

                    <div className={styles.formHeader}>
                        <div className={styles.icon}>
                            ✎
                        </div>

                        <div>
                            <h2>Post Details</h2>

                            <p>
                                Fill in the information below.
                            </p>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className={styles.form}
                    >

                        {/* Title */}
                        <div className={styles.formGroup}>

                            <label htmlFor="title">
                                Post Title <span>*</span>
                            </label>

                            <input
                                id="title"
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Enter an interesting title"
                                required
                            />

                        </div>

                        {/* Slug */}
                        <div className={styles.formGroup}>

                            <label htmlFor="slug">
                                Slug <span>*</span>
                            </label>

                            <input
                                id="slug"
                                type="text"
                                name="slug"
                                value={form.slug}
                                onChange={handleChange}
                                placeholder="my-first-post"
                                required
                            />

                            <small className={styles.hint}>
                                Use lowercase letters and
                                hyphens for the URL.
                            </small>

                        </div>

                        {/* Author */}
                        <div className={styles.formGroup}>

                            <label htmlFor="author">
                                Author <span>*</span>
                            </label>

                            <input
                                id="author"
                                type="text"
                                name="author"
                                value={form.author}
                                onChange={handleChange}
                                placeholder="Enter author name"
                                required
                            />

                        </div>

                        {/* Content */}
                        <div className={styles.formGroup}>

                            <label htmlFor="content">
                                Content <span>*</span>
                            </label>

                            <textarea
                                id="content"
                                name="content"
                                value={form.content}
                                onChange={handleChange}
                                placeholder="Write your thoughts here..."
                                rows={8}
                                required
                            />

                            <span className={styles.counter}>
                                {form.content.length} characters
                            </span>

                        </div>

                        {/* Error Message */}
                        {message && (
                            <p
                                className={styles.error}
                                role="alert"
                            >
                                {message}
                            </p>
                        )}

                        {/* Form Buttons */}
                        <div className={styles.formActions}>

                            <Link
                                href="/posts"
                                className={styles.cancelBtn}
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={loading}
                                className={styles.submitBtn}
                            >
                                {loading
                                    ? "Creating..."
                                    : "+ Create Post"}
                            </button>

                        </div>

                    </form>
                </div>
            </section>

            {/* Footer */}
            <footer className={styles.footer}>

                <h3>PostSpace.</h3>

                <p>
                    Built with Next.js and MongoDB
                </p>

                <p>
                    © 2026 PostSpace. All rights reserved.
                </p>

            </footer>

        </main>
    );
}