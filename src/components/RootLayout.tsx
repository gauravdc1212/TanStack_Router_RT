import { Outlet, Link } from "@tanstack/react-router";

export default function RootLayout() {
  return (
    <>
      <h1>My Blog App</h1>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <Link to="/posts">Posts</Link>
      </nav>

      <hr />

      <Outlet />
    </>
  );
}