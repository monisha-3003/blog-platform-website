import { useEffect, useState } from "react";
import api from "../api.js";
import BlogCard from "../components/BlogCard.jsx";
import Pagination from "../components/Pagination.jsx";
import Spinner from "../components/Spinner.jsx";
import { useDebounce } from "../hooks/useDebounce.js";

const categories = ["", "Technology", "Education", "Travel", "Health", "Lifestyle"];

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      const { data } = await api.get("/posts", {
        params: { search: debouncedSearch, category, page, limit: 6 }
      });
      setPosts(data.posts);
      setTotalPages(data.totalPages);
      setLoading(false);
    };

    loadPosts().catch(() => setLoading(false));
  }, [debouncedSearch, category, page]);

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleCategory = (value) => {
    setCategory(value);
    setPage(1);
  };

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
              College-ready full stack project
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-slate-950 sm:text-5xl">
              Share ideas, read stories, and discuss through comments.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              A complete blog platform with authentication, searchable posts, categories,
              dashboards, profiles and comment management.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <label className="text-sm font-semibold text-slate-700">Search blogs</label>
            <input
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
              placeholder="Search by title or content"
            />
            <label className="mt-4 block text-sm font-semibold text-slate-700">Category</label>
            <select
              value={category}
              onChange={(event) => handleCategory(event.target.value)}
              className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
            >
              {categories.map((item) => (
                <option key={item || "all"} value={item}>
                  {item || "All Categories"}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">Latest Blogs</h2>
            <p className="text-slate-600">Browse recent posts from all users.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.filter(Boolean).map((item) => (
              <button
                key={item}
                onClick={() => handleCategory(item)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  category === item ? "bg-emerald-600 text-white" : "bg-white text-slate-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <Spinner label="Loading blogs" />
        ) : posts.length ? (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-slate-600">
            No blogs found. Try another search or category.
          </div>
        )}
      </section>
    </>
  );
};

export default Home;
