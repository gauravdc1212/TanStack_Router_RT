// src/routes/posts/index.tsx
import { createFileRoute, Link } from "@tanstack/react-router";

const posts = [
  { id: "1", title: "React Basics" },
  { id: "2", title: "TanStack Router" },
];

export const Route = createFileRoute("/posts/")({
  component: Posts,
});

function Posts() {
  return (
    <div>
      <h2>Posts</h2>

      {posts.map((post) => (
        <div key={post.id}>
          <Link to="/posts/$postId" params={{ postId: post.id }}>
            {post.title}
          </Link>
        </div>
      ))}
    </div>
  );
}
