import { useEffect, useState } from "react";
import api from "../api.js";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Profile = () => {
  const { refreshUser, showToast } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/users/profile").then(({ data }) => {
      setForm({ name: data.name, email: data.email, password: "" });
      setLoading(false);
    });
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = { name: form.name, email: form.email };
      if (form.password) payload.password = form.password;
      const { data } = await api.put("/users/profile", payload);
      refreshUser(data);
      setForm({ name: data.name, email: data.email, password: "" });
      showToast("Profile updated");
    } catch (error) {
      showToast(error.response?.data?.message || "Profile update failed", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner label="Loading profile" />;

  return (
    <section className="mx-auto max-w-2xl px-4 py-12">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">My Profile</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-4 py-3"
            required
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-4 py-3"
            required
          />
          <input
            type="password"
            minLength="6"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-4 py-3"
            placeholder="New password"
          />
          <button className="rounded-md bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700">
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Profile;
