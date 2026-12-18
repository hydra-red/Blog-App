import { Link } from "react-router";
import { useEffect, useState } from "react";
import axiosInstance from "../../lib/axiosInstance.js";
import PostCard from "./PostCard.jsx";
import Loader from "./Loader.jsx";

export default function Posts() {
  const [posts, setPost] = useState([]);
  const [loading, setLaoding] = useState(false);

  useEffect(() => {
    setLaoding(true);
    async function fetchPost() {
      try {
        const response = await axiosInstance.get("/posts");
        const data = await response.data;
        console.log(data.posts);
        setPost(data.posts);
      } catch (error) {
        console.log(error.response.data.message);
      } finally {
        setLaoding(false);
      }
    }
    fetchPost();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (posts.length <= 0 && !loading) {
    return (
      <section className="mx-auto my-12 w-full max-w-7xl px-4 text-center">
        <h1 className="text-2xl font-bold sm:text-4xl">No posts found</h1>
        <Link className="btn btn-primary mt-5" to="/create">
          Create post
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto my-6 grid w-full max-w-7xl grid-cols-1 items-stretch gap-4 px-4 sm:grid-cols-2 sm:gap-5 sm:px-6 lg:px-8 xl:grid-cols-3">
      {posts.map((post) => (
        <PostCard post={post} key={post._id} />
      ))}
    </section>
  );
}
