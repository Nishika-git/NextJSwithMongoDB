export const instant = false;
import Link from "next/link";
async function getPosts() {
    const response = await fetch(`http://localhost:3000/api/posts`,
        { cache: "no-store" }
    );
    if (!response.ok) {
    }
    return response.json();
}
export default async function PostsPage() {
    const posts = await getPosts();
    return (
        <main>
          
            <h1>All Posts</h1>
            <Link href="/posts/new">Create Post</Link>
            {posts.map((post) => (
                <article key={post._id}>
                    <h2>{post.title}</h2> <p>{post.content}</p>
                    <p>By {post.author}</p>
                    <Link href={`/posts/edit/${post._id}`}>
                        Edit
                    </Link>
                </article>
            ))}
        </main>
    );
}