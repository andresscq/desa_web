// src/hooks/usePosts.js
import { useFetch } from "./useFetch";

const BASE_URL = "http://localhost:3000/posts"; // Cambiar según el servidor

export function usePosts() {
  const { data, loading, error } = useFetch(BASE_URL);
  return {
    posts: data,
    loading,
    error,
  };
}

export function usePostDetail(id) {
  const { data, loading, error } = useFetch(`${BASE_URL}/${id}`);
  return {
    post: data,
    loading,
    error,
  };
}
