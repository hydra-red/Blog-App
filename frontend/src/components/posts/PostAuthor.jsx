import { useEffect, useState } from "react";
import { Link } from "react-router";
import axiosInstance from "../../lib/axiosInstance";

// React Time Ago and JavaScript Time Ago are libraries that allow you to display timestamps in a human-readable format, such as "5 minutes ago" or "2 days ago". They provide a convenient way to show relative time information to users, making it easier for them to understand when an event occurred without needing to interpret exact timestamps.
// Learn About them
import ReactTimeAgo from "react-time-ago";
import TimeAgo from "javascript-time-ago";

import en from "javascript-time-ago/locale/en.json";
import ru from "javascript-time-ago/locale/ru.json";

TimeAgo.addDefaultLocale(en);
TimeAgo.addDefaultLocale(ru);

const PostAuthor = ({ id, createdAt }) => {
  const [author, setAuthor] = useState({});

  useEffect(() => {
    async function fetchAuthor() {
      try {
        const response = await axiosInstance.get(`/users/${id}`);
        const data = await response.data;
        console.log(data);
        setAuthor(data.user);
      } catch (error) {
        console.log(error.response.data.message);
      }
    }
    fetchAuthor();
  }, []);

  return (
    <Link
      className="flex min-w-0 items-center gap-3 rounded-lg"
      to={`/posts/user/${id}`}
    >
      <img
        alt={author.name}
        className="h-10 w-10 shrink-0 rounded-full object-cover"
        src={`${import.meta.env.VITE_ASSET_URL}/${author.avatar}`}
      />
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">
          {author.name}
        </span>
        <span className="block text-xs text-base-content/60">
          <ReactTimeAgo date={new Date(createdAt)} locale="en-US" />
        </span>
      </span>
    </Link>
  );
};

export default PostAuthor;
