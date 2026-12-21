"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./editPost.module.css";

export default function EditPostPage() {

    const { id } = useParams();
    const router = useRouter();

    const [form, setForm] = useState({
        title: "",
        slug: "",
        author: "",
        content: "",
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [loadError, setLoadError] = useState(false);

    // GET: Fetch existing post

    useEffect(() => {

        async function loadPost() {

            setLoading(true);
            setLoadError(false);
            setMessage("");

            try {

                const response = await fetch(
                    `/api/posts/${id}`,
                    { cache: "no-store" }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.error ||
                        data.message ||
                        "Failed to load post"
                    );
                }

                setForm({
                    title: data.title || "",
                    slug: data.slug || "",
                    author: data.author || "",
                    content: data.content || "",
                });

            } catch (error) {

                setMessage(error.message);
                setLoadError(true);

            } finally {

                setLoading(false);

            }
        }

        if (id) {
            loadPost();
        }

    }, [id]);


    // Handle input changes

    function handleChange(event) {

        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));

    }


    // PUT: Update existing post

    async function handleSubmit(event) {

        event.preventDefault();

        setUpdating(true);
        setMessage("");

        try {

            const response = await fetch(
                `/api/posts/${id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify(form),
                }
            );

            if (!response.ok) {

                const data = await response.json();

                throw new Error(
                    data.error ||
                    data.message ||
                    "Update failed"
                );
            }

            router.push(`/posts/${id}`);
            router.refresh();

        } catch (error) {

            setMessage(error.message);

        } finally {

            setUpdating(false);

        }
    }


    // DELETE: Delete existing post

    async function deletePost() {

        const confirmed = window.confirm(
            "Are you sure you want to delete this post?"
        );

        if (!confirmed) return;

        setDeleting(true);
        setMessage("");

        try {

            const response = await fetch(
                `/api/posts/${id}`,
                {
                    method: "DELETE",
                }
            );

            if (!response.ok) {

                const data = await response.json();

                throw new Error(
                    data.error ||
                    data.message ||
                    "Delete failed"
                );
            }

            router.push("/posts");
            router.refresh();

        } catch (error) {

            setMessage(error.message);

        } finally {

            setDeleting(false);

        }
    }


    return (

        <main className={styles.container}>

            {/* Navbar */}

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


            {/* Hero Section */}

            <section className={styles.hero}>

                <Link
                    href={`/posts/${id}`}
                    className={styles.backLink}
                >
                    ← Back to Article
                </Link>

                <h1>Edit Post<span>.</span></h1>

                <p>
                    Update your ideas and improve your content.
                </p>

            </section>


            {/* Edit Form Section */}

            <section className={styles.formSection}>

                {loading ? (

                    <div className={styles.loadingContainer}>

                        <div className={styles.spinner}></div>

                        <p>Loading post...</p>

                    </div>

                ) : loadError ? (

                    <div className={styles.formCard}>

                        <p className={styles.error}>
                            {message}
                        </p>

                        <Link
                            href="/posts"
                            className={styles.backLink}
                        >
                            ← Return to Posts
                        </Link>

                    </div>

                ) : (

                    <div className={styles.editorWrapper}>

                        <div className={styles.formCard}>

                            <div className={styles.formHeader}>

                                <div className={styles.icon}>
                                    ✎
                                </div>

                                <div>
                                    <h2>Edit Post Details</h2>

                                    <p>
                                        Make changes to your existing post.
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
                                        name="title"
                                        value={form.title}
                                        onChange={handleChange}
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
                                        name="slug"
                                        value={form.slug}
                                        onChange={handleChange}
                                        required
                                    />

                                    <small className={styles.hint}>
                                        Use lowercase letters and hyphens.
                                    </small>

                                </div>


                                {/* Author */}

                                <div className={styles.formGroup}>

                                    <label htmlFor="author">
                                        Author <span>*</span>
                                    </label>

                                    <input
                                        id="author"
                                        name="author"
                                        value={form.author}
                                        onChange={handleChange}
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
                                        rows={10}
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


                                {/* Action Buttons */}

                                <div className={styles.formActions}>

                                    <Link
                                        href={`/posts/${id}`}
                                        className={styles.cancelBtn}
                                    >
                                        Cancel
                                    </Link>

                                    <button
                                        type="submit"
                                        disabled={updating || deleting}
                                        className={styles.updateBtn}
                                    >

                                        {updating
                                            ? "Updating..."
                                            : "Update Post"}

                                    </button>

                                </div>

                            </form>

                        </div>


                        {/* Delete Section */}

                        <div className={styles.dangerZone}>

                            <h2>⚠ Danger Zone</h2>

                            <p>
                                Permanently delete this post.
                                This action cannot be undone.
                            </p>

                            <button
                                type="button"
                                onClick={deletePost}
                                disabled={deleting || updating}
                                className={styles.deleteBtn}
                            >

                                {deleting
                                    ? "Deleting..."
                                    : "Delete Post"}

                            </button>

                        </div>

                    </div>

                )}

            </section>


            {/* Footer */}

            <footer className={styles.footer}>

                <h3>PostSpace.</h3>

                <p>Built with Next.js and MongoDB</p>

                <p>© 2026 PostSpace. All rights reserved.</p>

            </footer>

        </main>

    );
}