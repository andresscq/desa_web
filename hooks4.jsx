// src/components/PostDetail.js
import React from "react";
import { usePostDetail } from "../hooks/usePosts";

export default function PostDetail({ id }) {
  const { post, loading, error } = usePostDetail(id);

  if (loading) return <p>Cargando información...</p>;
  if (error) return <p>Ocurrió un error: {error}</p>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
}
