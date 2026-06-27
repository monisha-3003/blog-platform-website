import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api.js";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const categories = ["Technology", "Education", "Travel", "Health", "Lifestyle"];

const PostForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useAuth();
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "Technology",
    image: ""
  });

  useEffect(() => {
    if (!isEdit) return;
    api.get(`/posts/${id}`).then(({ data }) => {
      setForm({
        title: data.title,
        content: data.content,
        category: data.category,
        image: data.image || ""
      });
      setLoading(false);
    });
  }, [id, isEdit]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("content", form.content);
      formData.append("category", form.category);
      formData.append("existingImage", form.image);
      if (selectedImage) {
        formData.append("image", selectedImage);
      }

      const config = {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      };

      if (isEdit) {
        await api.put(`/posts/${id}`, formData, config);
        showToast("Blog updated");
      } else {
        await api.post("/posts", formData, config);
        showToast("Blog created");
      }
      navigate("/dashboard");
    } catch (error) {
      showToast(error.response?.data?.message || "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner label="Loading blog" />;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">{isEdit ? "Edit Blog" : "Create Blog"}</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-4 py-3"
            placeholder="Blog title"
            required
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-4 py-3"
          >
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setSelectedImage(e.target.files[0] || null)}
            className="w-full rounded-md border border-slate-300 px-4 py-3 file:mr-4 file:rounded-md file:border-0 file:bg-emerald-50 file:px-4 file:py-2 file:font-semibold file:text-emerald-700"
          />
          {isEdit && form.image && !selectedImage && (
            <p className="text-sm text-slate-500">Current image will be kept unless you choose a new one.</p>
          )}
          <textarea
            rows="10"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-4 py-3"
            placeholder="Write your blog content"
            required
          />
          <button className="rounded-md bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700">
            {saving ? "Saving..." : "Save Blog"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default PostForm;
