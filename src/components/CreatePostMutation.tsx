import { useCreatePost } from "../hooks/usePosts";

export function CreatePostMutation() {
  const { mutate, data } = useCreatePost();

  // if (isLoading) return <h1>Loading...</h1>;
  // if (isError) return <h1>{isError.message}</h1>;

  const handleCreatePost = () => {
    mutate({
      title: "title",
      body: "body",
      userId: 1,
    });
  };
  return (
    <>
      <button onClick={handleCreatePost}>Crear post</button>
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </>
  );
}
