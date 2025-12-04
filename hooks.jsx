// src/components/PostList.js
import React from "react";
import { usePosts } from "../hooks/usePosts";

export default function PostList() {
  const { posts, loading, error } = usePosts();

  if (loading) return <p>Cargando lista de publicaciones...</p>;
  if (error) return <p>Ha ocurrido un error: {error}</p>;

  return (
    <ul>
      {posts.map((item) => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  );
}
