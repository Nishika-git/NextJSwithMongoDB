"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "../auth.module.css";
export default function Profile() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    useEffect(() => {
        async function getProfile() {
            try {
                const res = await fetch("/api/auth/profile", {
                    method: "GET",
                    credentials: "same-origin",
                    cache: "no-store"
                });
                if (res.status === 401) {
                    router.replace("/login");
                    return;
                }
                const data = await res.json();
                if (res.ok) setUser(data.user);
                else setMessage(data.message || "Unable to load profile");
            } catch (error) {
                setMessage("Unable to load profile");
            } finally {
                setLoading(false);
            }
        }
        getProfile();
    }, [router]);
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                {loading ? <p>Loading profile...</p> : message ? (
                    <p className={styles.error}>{message}</p>
                ) : user ? (
                    <>
                        <h1>Welcome, {user.name}!</h1>
                        <p>You are successfully logged in.</p>
                        <div className={styles.details}>
                            <p><strong>Name:</strong> {user.name}</p>
                            <p><strong>Email:</strong> {user.email}</p>
                            <p><strong>Role:</strong> {user.role}</p>
                        </div>
                        <button onClick={() => router.push("/")}>
                            Go to Home
                        </button>
                    </>
                ) : <p>Redirecting...</p>}
            </div>
        </div>
    );
}