import { CreatePostMutation } from "./components/CreatePostMutation";
import { PostsList } from "./components/PostsList";

export default function App() {
  return (
    <div>
      <header>
        <h1>tanstackquery</h1>
      </header>

      <main>
        <CreatePostMutation />
        <PostsList />
      </main>
    </div>
  );
}
