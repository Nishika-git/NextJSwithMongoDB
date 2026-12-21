"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "../auth.module.css";
export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    async function handleLogin(e) {
        e.preventDefault();
        setMessage("");
        setLoading(true);
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (res.ok) router.replace("/profile");
            else setMessage(data.message || "Login failed");
        } catch (error) {
            setMessage("Something went wrong. Try again.");
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className={styles.container}>
            <form className={styles.card} onSubmit={handleLogin}>
                <h1>Welcome Back</h1>
                <p>Login to your account</p>
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" value={email}
                    autoComplete="email" required
                    onChange={e => setEmail(e.target.value)} />
                <label htmlFor="password">Password</label>
                <input id="password" type="password" value={password}
                    autoComplete="current-password" required
                    onChange={e => setPassword(e.target.value)} />
                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
                {message && <p className={styles.error}>{message}</p>}
                <p>New user? <Link href="/register">Register</Link></p>
            </form>
        </div>
    );
}