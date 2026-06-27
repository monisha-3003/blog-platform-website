import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api.js";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const fallbackImage =
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80";

const apiRoot = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const serverRoot = apiRoot.replace(/\/api\/?$/, "");

const getImageSource = (image) => {
  if (!image) return fallbackImage;
  return image.startsWith("http") ? image : `${serverRoot}${image}`;
};

const BlogDetail = () => {
  const { id } = useParams();
  const { user, showToast } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);

  const loadComments = async () => {
    const { data } = await api.get(`/comments/${id}`);
    setComments(data);
  };

  useEffect(() => {
    const loadPage = async () => {
      const [{ data: postData }, { data: commentsData }] = await Promise.all([
        api.get(`/posts/${id}`),
        api.get(`/comments/${id}`)
      ]);
      setPost(postData);
      setComments(commentsData);
      setLoading(false);
    };

    loadPage().catch(() => setLoading(false));
  }, [id]);

  const handleComment = async (event) => {
    event.preventDefault();
    if (!comment.trim()) return;

    try {
      await api.post("/comments", { post_id: id, comment });
      setComment("");
      showToast("Comment added");
      loadComments();
    } catch (error) {
      showToast(error.response?.data?.message || "Comment failed", "error");
    }
  };

  const handleDelete = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await api.delete(`/comments/${commentId}`);
      showToast("Comment deleted");
      loadComments();
    } catch (error) {
      showToast(error.response?.data?.message || "Delete failed", "error");
    }
  };

  if (loading) return <Spinner label="Loading blog" />;

  if (!post) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-slate-950">Blog not found</h1>
        <Link to="/" className="mt-4 inline-block font-semibold text-emerald-700">
          Back to home
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <img src={getImageSource(post.image)} alt={post.title} className="h-72 w-full object-cover" />
        <div className="p-6 sm:p-8">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            {post.category}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-slate-950 sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-sm text-slate-500">
            By {post.author} on {new Date(post.created_at).toLocaleDateString()}
          </p>
          <div className="prose-content mt-8 whitespace-pre-line text-lg leading-8 text-slate-700">
            {post.content}
          </div>
        </div>
      </article>

      <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-950">Comments</h2>
        {user ? (
          <form onSubmit={handleComment} className="mt-5 flex flex-col gap-3">
            <textarea
              rows="3"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-4 py-3"
              placeholder="Add your comment"
              required
            />
            <button className="self-start rounded-md bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700">
              Add Comment
            </button>
          </form>
        ) : (
          <p className="mt-4 text-slate-600">
            <Link to="/login" className="font-semibold text-emerald-700">Login</Link> to add a comment.
          </p>
        )}

        <div className="mt-6 space-y-4">
          {comments.length ? (
            comments.map((item) => (
              <div key={item.id} className="rounded-lg border border-slate-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{item.author}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(item.created_at).toLocaleString()}
                    </p>
                  </div>
                  {user?.id === item.user_id && (
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-sm font-semibold text-rose-700 hover:text-rose-800"
                    >
                      Delete
                    </button>
                  )}
                </div>
                <p className="mt-3 text-slate-700">{item.comment}</p>
              </div>
            ))
          ) : (
            <p className="rounded-lg bg-slate-50 p-4 text-slate-600">No comments yet.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogDetail;
