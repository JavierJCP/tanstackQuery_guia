import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createPost, getPots, updatePost } from "../services/posts";

export function usePosts() {
  const queryPosts = useQuery({
    queryKey: ["posts"],
    queryFn: getPots,
    // refetchInterval: 5000, // define el tiempo de refretch automatico
    // refetchIntervalInBackground: true, // se ejecuta el refetchInterval incluso si el usuario esta en otroa pantalla
  });

  return {
    posts: queryPosts.data || [],
    isLoading: queryPosts.isLoading,
    error: queryPosts.error,
    refetch: queryPosts.refetch,
  };
}

export function useCreatePost() {
  const mutation = useMutation({
    mutationKey: ["createPost"],
    mutationFn: createPost,
    onSuccess: (data) => {
      console.log("Post creado");
      console.log(data);
    },
  });

  return mutation;
}

export function useUpdatePost() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationKey: ["updatePost"],
    mutationFn: updatePost,
    onSuccess: (data) => {
      console.log("Post actualizado", data);
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
  return mutation;
}
