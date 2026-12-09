"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function NewPostPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        title: "",
        slug: "",
        content: "",
        author: "",
    });
    const [message, setMessage] = useState("");
    function handleChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({
            ...current,
            [name]: value,
        }
        ));
        async function handleSubmit(event) {
            event.preventDefault();
            setMessage("Saving...");
            const response = await fetch("/api/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });
            const data = await response.json();
            if (!response.ok) {
                setMessage(data.message || "Something went wrong");
                return;
            }
            return (
                <main>
                    router.push(`/posts`);
                    return;

                    <h1>Create Post</h1>
                    <form onSubmit={handleSubmit}>
                        <input
                            name="title"
                            placeholder="Title"
                            value={form.title}
                            onChange={handleChange}
                        />
                        <input
                            name="slug"
                            placeholder="Slug"
                            value={form.slug}
                            onChange={handleChange}
                        />
                        <textarea
                            name="content"
                            placeholder="Content"
                            value={form.content}
                            onChange={handleChange}
                        />
                        <input
                            name="author"

                            placeholder="Author"
                            value={form.author}
                            onChange={handleChange}
                        />
                        <button type="submit">Create Post</button>
                    </form>
                    <p>{message}</p>

                </main>
            );
        }
    }
}