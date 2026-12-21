import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";
import styles from "./singlePost.module.css";

async function PostDetails({ params }) {
    const { id } = await params;

    // Validate MongoDB ID
    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
        notFound();
    }

    // Connect to MongoDB
    await connectDB();

    // Fetch a single post
    const post = await Post.findById(id);

    // Check whether post exists
    if (!post) {
        notFound();
    }

    return (
        <article className={styles.article}>

            <span className={styles.tag}>
                BLOG ARTICLE
            </span>

            <h1 className={styles.title}>
                {post.title}
            </h1>

            <div className={styles.authorSection}>
                <div className={styles.avatar}>
                    {String(post.author || "U")
                        .charAt(0)
                        .toUpperCase()}
                </div>

                <div>
                    <span className={styles.authorLabel}>
                        Written by
                    </span>

                    <p className={styles.authorName}>
                        {post.author || "Unknown"}
                    </p>
                </div>
            </div>

            <div className={styles.content}>
                {post.content}
            </div>

            <div className={styles.actions}>
                <Link
                    href="/posts"
                    className={styles.backBtn}
                >
                    ← All Posts
                </Link>

                <Link
                    href={`/posts/edit/${post._id}`}
                    className={styles.editBtn}
                >
                    ✎ Edit Post
                </Link>
            </div>

        </article>
    );
}

export default function SinglePostPage({ params }) {
    return (
        <main className={styles.container}>

            <nav className={styles.navbar}>
                <Link href="/" className={styles.logo}>
                    PostSpace<span>.</span>
                </Link>

                <div className={styles.navLinks}>
                    <Link href="/">Home</Link>
                    <Link href="/posts">Posts</Link>
                    <Link href="/profile">My Profile</Link>
                </div>
            </nav>

            <section className={styles.articleSection}>

                <Link
                    href="/posts"
                    className={styles.backLink}
                >
                    ← Back to Posts
                </Link>

                <Suspense fallback={<p>Loading post...</p>}>
                    <PostDetails params={params} />
                </Suspense>

            </section>

            <footer className={styles.footer}>
                <h3>PostSpace.</h3>
                <p>Built with Next.js and MongoDB</p>
                <p>© 2026 PostSpace. All rights reserved.</p>
            </footer>

        </main>
    );
}