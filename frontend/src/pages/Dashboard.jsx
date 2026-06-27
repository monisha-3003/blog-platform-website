import { useEffect, useState } from "react";
import api from "../api.js";
import BlogCard from "../components/BlogCard.jsx";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useAuth();

  const loadDashboard = async () => {
    const { data } = await api.get("/users/dashboard");
    setStats(data);
    setLoading(false);
  };

  useEffect(() => {
    loadDashboard().catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog post?")) return;
    try {
      await api.delete(`/posts/${id}`);
      showToast("Blog deleted");
      loadDashboard();
    } catch (error) {
      showToast(error.response?.data?.message || "Delete failed", "error");
    }
  };

  if (loading) return <Spinner label="Loading dashboard" />;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-950">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold text-slate-500">Total Blogs</p>
          <p className="mt-2 text-4xl font-extrabold text-emerald-700">{stats.totalBlogs}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold text-slate-500">Total Comments</p>
          <p className="mt-2 text-4xl font-extrabold text-emerald-700">{stats.totalComments}</p>
        </div>
      </div>
      <h2 className="mt-10 text-2xl font-bold text-slate-950">My Posts</h2>
      {stats.posts.length ? (
        <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stats.posts.map((post) => (
            <BlogCard key={post.id} post={post} showActions onDelete={handleDelete} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-lg border border-slate-200 bg-white p-8 text-slate-600">
          You have not created any blogs yet.
        </div>
      )}
    </section>
  );
};

export default Dashboard;
