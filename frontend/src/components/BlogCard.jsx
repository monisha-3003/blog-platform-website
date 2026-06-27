import { Link } from "react-router-dom";

const fallbackImage =
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80";

const apiRoot = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const serverRoot = apiRoot.replace(/\/api\/?$/, "");

const getImageSource = (image) => {
  if (!image) return fallbackImage;
  return image.startsWith("http") ? image : `${serverRoot}${image}`;
};

const BlogCard = ({ post, showActions = false, onDelete }) => (
  <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
    <img
      src={getImageSource(post.image)}
      alt={post.title}
      className="h-48 w-full object-cover"
    />
    <div className="space-y-3 p-5">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-emerald-700">
        <span className="rounded-full bg-emerald-50 px-3 py-1">{post.category}</span>
        <span className="text-slate-400">{new Date(post.created_at).toLocaleDateString()}</span>
      </div>
      <h3 className="text-xl font-bold text-slate-900">{post.title}</h3>
      <p className="line-clamp-3 text-sm leading-6 text-slate-600">{post.content}</p>
      <div className="flex items-center justify-between gap-3 text-sm text-slate-500">
        <span>By {post.author}</span>
        <span>{post.comment_count || 0} comments</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link
          to={`/blogs/${post.id}`}
          className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Read More
        </Link>
        {showActions && (
          <>
            <Link
              to={`/edit/${post.id}`}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Edit
            </Link>
            <button
              onClick={() => onDelete(post.id)}
              className="rounded-md border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  </article>
);

export default BlogCard;
