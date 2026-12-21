"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./logout.module.css";

export default function LogoutButton() {

    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function handleLogout() {

        setLoading(true);

        try {

            const response = await fetch("/api/auth/logout", {
                method: "POST",
                credentials: "same-origin",
            });

            if (!response.ok) {
                throw new Error("Logout failed");
            }

            router.replace("/login");
            router.refresh();

        } catch (error) {

            alert(error.message);

        } finally {

            setLoading(false);

        }
    }

    return (
        <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
            className={styles.logoutBtn}
        >
            {loading ? "Logging out..." : "Logout"}
        </button>
    );
}