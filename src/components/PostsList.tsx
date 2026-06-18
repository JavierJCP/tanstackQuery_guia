import React, { useRef, useState } from "react";
import { usePosts, useUpdatePost } from "../hooks/usePosts";
import type { Post } from "../types/post";

export function PostsList() {
  const { posts, isLoading, error, refetch } = usePosts();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [currentPost, setCurrentPost] = useState<Post | null>(null);
  const { mutate } = useUpdatePost();

  const handleOpenModal = (id: number) => {
    dialogRef.current?.showModal();
    const postIndex = posts.findIndex((post) => post.id === id);
    if (postIndex === -1) throw new Error("Post not found");
    setCurrentPost(posts[postIndex]);
  };

  const handleUpdatePost = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    mutate({
      id: currentPost!.id,
      body: currentPost!.body,
      title: data.title.toString(),
      userId: currentPost!.userId,
    });
    console.log(currentPost);
    dialogRef.current?.close();
    e.currentTarget.reset();
    setCurrentPost(null);
  };

  if (isLoading) return <h1>Loading...</h1>;
  if (error) return <h1>{error.message}</h1>;

  return (
    <div>
      <div className="modal">
        <dialog ref={dialogRef}>
          <form method="dialog" onSubmit={(e) => handleUpdatePost(e)}>
            <h3>Edit Post</h3>
            <label htmlFor="title">
              New Title:
              <input type="text" id="title" name="title" required />
            </label>

            <button type="submit">Save</button>
          </form>
        </dialog>
      </div>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h3>
              {post.title} / {post.id}
            </h3>
            <p>{post.body}</p>
            <button onClick={() => handleOpenModal(post.id)}>Edit</button>
          </li>
        ))}
      </ul>
      <button onClick={() => refetch()}>refetch</button>
    </div>
  );
}
