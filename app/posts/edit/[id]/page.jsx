"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
export default function EditPostPage() {
    const { id } = useParams();
    const router = useRouter();
    const [form, setForm] = useState({
        title: "",
        slug: "",
        content: "",
        author: "",
    });
    const [message, setMessage] = useState("Loading..."); useEffect(() => {
        async function loadPost() {
            const response = await fetch(`/api/posts/${id}`);
            const data = await response.json();
            if (!response.ok) {
                setMessage(data.message || "Failed to load post");
                return;
            }
            setForm({
                title: data.title,
                slug: data.slug,
                content: data.content,
                author: data.author,
            });
            setMessage("");

        }
        loadPost()
    }, [id]);


    function handleChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({
            ...current,
            [name]: value,
        }))
    };
    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("Updating...");
        const response = await fetch(`/api/posts/${id}`, {
            method: "PUT", "Content-Type": "application/json",
            body: JSON.stringify(form)
        },)
        const data = await response.json();
        if (!response.ok) {
            setMessage(data.message || "Update failed");
            return;
        }
    };



    return (<main>

        router.push("/posts");
        <h1>Edit Post</h1>
        <form onSubmit={handleSubmit}>
            <input name="title" value={form.title} onChange={handleChange} />
            <input name="slug" value={form.slug} onChange={handleChange} />
            <textarea name="content" value={form.content} onChange={handleChange} />
            <input name="author" value={form.author} onChange={handleChange} />
            <button type="submit">Update Post</button>
        </form>
        <p>{message}</p>


    </main >
    );
}
async function deletePost(id) {
    const confirmed = window.confirm("Are you sure you want to delete this post?");
    if (!confirmed) return;
    const response = await fetch(`/api/posts/${id}`, { method: "DELETE", });
    const data = await response.json(); if (!response.ok) {
        alert(data.message || "Delete failed");
        return;
    }
    window.location.reload();
}