import type { Post } from "../types/post";

export async function getPots(): Promise<Post[]> {
  const result = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!result.ok) throw new Error("Failed to fetch posts");
  return result.json();
}

export async function createPost(post: Omit<Post, "id">): Promise<Post> {
  const result = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify(post),
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
  if (!result.ok) throw new Error("Failed to create post");
  const data = await result.json();
  return data;
}

export async function updatePost(post: Post): Promise<Post> {
  const result = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${post.id}`,
    {
      method: "PUT",
      body: JSON.stringify(post),
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
    },
  );
  if (!result.ok) throw new Error("Failed to update post");
  const data = await result.json();
  return data;
}
