import Link from "next/link";
import styles from "./home.module.css";
import LogoutButton from "./components/logoutButton";

export default function HomePage() {
    return (
        <main className={styles.container}>

            {/* Navigation Bar */}
            <nav className={styles.navbar}>
                <Link href="/" className={styles.logo}>
                    PostSpace<span>.</span>
                </Link>

                <div className={styles.navLinks}>
                    <Link href="/">Home</Link>
                    <Link href="/posts">Posts</Link>
                    <Link href="/profile">My Profile</Link>
                    <Link href="/login">Login</Link>

                    <Link
                        href="/register"
                        className={styles.registerBtn}
                    >
                        Register
                    </Link>
                    <LogoutButton />
                </div>
            </nav>

            {/* Hero Section */}
            <section className={styles.hero}>
                <span className={styles.tagline}>
                    YOUR DIGITAL WRITING SPACE
                </span>

                <h1>
                    Create. Share.
                    <br />
                    <span>Express yourself.</span>
                </h1>

                <p>
                    A simple platform to create, manage and
                    explore posts. Your ideas deserve a space
                    of their own.
                </p>

                <div className={styles.heroButtons}>
                    <Link
                        href="/register"
                        className={styles.primaryBtn}
                    >
                        Get Started →
                    </Link>

                    <Link
                        href="/posts"
                        className={styles.secondaryBtn}
                    >
                        Explore Posts
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className={styles.features}>
                <h2>Everything you need</h2>

                <p className={styles.subtitle}>
                    A simple space for your thoughts and ideas.
                </p>

                <div className={styles.featureGrid}>

                    <div className={styles.card}>
                        <div className={styles.icon}>✎</div>

                        <h3>Create Posts</h3>

                        <p>
                            Write and publish your ideas
                            effortlessly.
                        </p>

                        <Link href="/posts">
                            Get started →
                        </Link>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.icon}>▤</div>

                        <h3>Explore Posts</h3>

                        <p>
                            Discover and read published
                            content.
                        </p>

                        <Link href="/posts">
                            View posts →
                        </Link>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.icon}>♙</div>

                        <h3>Your Account</h3>

                        <p>
                            Access your personal profile
                            securely.
                        </p>

                        <Link href="/profile">
                            My profile →
                        </Link>

                        
                    </div>

                </div>
            </section>

            {/* Footer */}
            <footer className={styles.footer}>
                <h3>PostSpace.</h3>

                <p>
                    Built with Next.js, MongoDB and Passport.js
                </p>

                <p>© 2026 PostSpace. All rights reserved.</p>
            </footer>

        </main>
    );
}