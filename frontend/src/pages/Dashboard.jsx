import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { DUMMY_POSTS } from "../components/posts/postsData.js";
import { useUserContext } from "../context/UserContext.jsx";

const Dashboard = () => {

   // Authorization Check
  const { user } = useUserContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      console.log(user);
      navigate("/login");
    }
  }, []);

  const { id } = useParams();
  const [deletedPostIds, setDeletedPostIds] = useState(() => new Set());
  const posts = DUMMY_POSTS.filter(
    (post) => post.authorId === Number(id) && !deletedPostIds.has(post.id),
  );

  const handleDelete = (postId) => {
    setDeletedPostIds((currentIds) => {
      const nextIds = new Set(currentIds);
      nextIds.add(postId);
      return nextIds;
    });
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {posts.length <= 0 ? (
        <div className="mx-auto my-12 w-full text-center">
          <h1 className="text-2xl font-bold sm:text-4xl">No posts found</h1>
          <Link className="btn btn-primary mt-5" to="/create">
            Create post
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-7">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex flex-col items-center justify-between gap-5 rounded-2xl px-5 py-5 shadow sm:px-10 md:flex-row"
            >
              <div className="flex w-full flex-col items-center gap-5 md:w-auto md:flex-row md:justify-center">
                <div className="w-full md:w-auto md:flex-none">
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="h-40 w-full rounded-2xl object-cover md:h-20 md:w-32"
                  />
                </div>
                <p className="text-center font-bold md:text-left">
                  {post.title}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <Link className="btn btn-ghost" to={`/posts/${post.id}`}>
                  View
                </Link>
                <Link className="btn btn-primary" to={`/posts/${post.id}/edit`}>
                  Edit
                </Link>
                <button
                  type="button"
                  className="btn btn-error"
                  onClick={() => handleDelete(post.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Dashboard;
