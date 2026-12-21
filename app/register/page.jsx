"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "../auth.module.css";
export default function Register() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    async function handleRegister(e) {
        e.preventDefault();
        setMessage("");
        setLoading(true);
        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password })
            });
            const data = await res.json();
            if (res.ok) router.push("/login");
            else setMessage(data.message || "Registration failed");
        } catch (error) {
            setMessage("Something went wrong. Try again.");
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className={styles.container}>
            <form className={styles.card} onSubmit={handleRegister}>
                <h1>Create Account</h1>
                <p>Register to get started</p>
                <label htmlFor="name">Full Name</label>
                <input id="name" value={name} autoComplete="name"
                    onChange={e => setName(e.target.value)} required />
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" value={email}
                    autoComplete="email" required
                    onChange={e => setEmail(e.target.value)} />
                <label htmlFor="password">Password</label>
                <input id="password" type="password" value={password}
                    autoComplete="new-password" minLength={8} required
                    onChange={e => setPassword(e.target.value)} />
                <button type="submit" disabled={loading}>
                    {loading ? "Registering..." : "Register"}
                </button>
                {message && <p className={styles.error}>{message}</p>}
                <p>Already registered? <Link href="/login">Login</Link></p>
            </form>
        </div>
    );
}
