import Link from "next/link";
import { Suspense } from "react";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";
import styles from "./posts.module.css";
import { connection } from "next/server";
// Fetch posts from MongoDB
async function PostsList() {
    await connection();
    await connectDB();

    const posts = await Post.find({}).sort({
        createdAt: -1,
    });

    return (
        <section className={styles.postsSection}>

            <div className={styles.sectionHeader}>
                <h2>All Posts</h2>

                <span className={styles.postCount}>
                    {posts.length} posts available
                </span>
            </div>

            {/* Empty State */}
            {posts.length === 0 && (
                <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>
                        ▤
                    </div>

                    <h2>No posts found</h2>

                    <p>
                        Create your first post and start
                        sharing your ideas.
                    </p>

                    <Link
                        href="/posts/new"
                        className={styles.createBtn}
                    >
                        + Create First Post
                    </Link>
                </div>
            )}

            {/* Posts Grid */}
            <div className={styles.postsGrid}>

                {posts.map((post) => (
                    <article
                        key={post._id.toString()}
                        className={styles.card}
                    >

                        {/* Clickable Post Card */}
                        <Link
                            href={`/posts/${post._id}`}
                            className={styles.cardLink}
                        >
                            <div className={styles.postIcon}>
                                ▤
                            </div>

                            <h2 className={styles.postTitle}>
                                {post.title}
                            </h2>

                            <p className={styles.postContent}>
                                {(post.content || "").length > 150
                                    ? post.content.slice(0, 150) + "..."
                                    : post.content}
                            </p>

                            <span className={styles.readMore}>
                                Read More →
                            </span>
                        </Link>

                        {/* Card Footer */}
                        <div className={styles.cardFooter}>

                            <div className={styles.author}>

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

                            <Link
                                href={`/posts/edit/${post._id}`}
                                className={styles.editBtn}
                            >
                                ✎ Edit Post
                            </Link>

                        </div>

                    </article>
                ))}

            </div>

        </section>
    );
}

// Loading Component
function PostsLoading() {
    return (
        <div className={styles.loadingContainer}>
            <div className={styles.spinner}></div>
            <p>Loading posts...</p>
        </div>
    );
}

// Main Posts Page
export default function PostsPage() {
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

            {/* Hero Section */}
            <section className={styles.hero}>

                <div>
                    <span className={styles.tagline}>
                        YOUR DIGITAL WRITING SPACE
                    </span>

                    <h1>
                        Explore Posts<span>.</span>
                    </h1>

                    <p>
                        Discover, create and manage your ideas.
                    </p>
                </div>

                <Link
                    href="/posts/new"
                    className={styles.createBtn}
                >
                    + Create Post
                </Link>

            </section>

            {/* Display Posts */}
            <Suspense fallback={<PostsLoading />}>
                <PostsList />
            </Suspense>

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