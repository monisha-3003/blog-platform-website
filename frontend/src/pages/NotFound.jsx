import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="mx-auto max-w-2xl px-4 py-20 text-center">
    <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">404</p>
    <h1 className="mt-3 text-4xl font-extrabold text-slate-950">Page not found</h1>
    <p className="mt-4 text-slate-600">
      The page you are looking for does not exist or may have been moved.
    </p>
    <Link
      to="/"
      className="mt-6 inline-block rounded-md bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
    >
      Go Home
    </Link>
  </section>
);

export default NotFound;
