import { useEffect, useState } from "react";
import { Link } from "react-router";
import { fetchOpportunities } from "../services/opportunityService.js";
import { OPPORTUNITY_TYPES } from "../constants/opportunityTypes.js";

// Full class names are written out so Tailwind can find them
const typeStyles = {
  internship: "bg-blue-100 text-blue-700",
  scholarship: "bg-green-100 text-green-700",
  hackathon: "bg-purple-100 text-purple-700",
  research: "bg-amber-100 text-amber-700",
  job: "bg-rose-100 text-rose-700",
};

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

function Opportunities() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [type, setType] = useState("");

  // Stores the latest response together with the filters it was fetched for
  const [result, setResult] = useState({ key: "", items: [], error: "" });

  const queryKey = `${debouncedSearch}|${type}`;
  // Still loading while the stored result belongs to older filters
  const loading = result.key !== queryKey;

  // Wait 400 ms after the user stops typing before using the search text
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    // Stops an old response from replacing a newer one
    let ignore = false;

    const params = {};
    if (debouncedSearch) params.search = debouncedSearch;
    if (type) params.type = type;

    fetchOpportunities(params)
      .then((data) => {
        if (!ignore) {
          setResult({ key: queryKey, items: data.opportunities, error: "" });
        }
      })
      .catch((err) => {
        if (!ignore) {
          setResult({
            key: queryKey,
            items: [],
            error: err.response?.data?.message || "Could not load opportunities.",
          });
        }
      });

    return () => {
      ignore = true;
    };
  }, [debouncedSearch, type, queryKey]);

  const hasFilters = Boolean(debouncedSearch || type);

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Opportunities</h1>
          <p className="mt-1 text-slate-600">
            Discover internships, scholarships, hackathons and more.
          </p>
        </div>
        <Link
          to="/opportunities/new"
          className="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Add opportunity
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title, organization or description"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:max-w-md"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm capitalize focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          <option value="">All types</option>
          {OPPORTUNITY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="mt-6 text-slate-500">Loading...</p>}

      {!loading && result.error && (
        <div className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
          {result.error}
        </div>
      )}

      {!loading && !result.error && result.items.length === 0 && (
        <p className="mt-6 text-slate-500">
          {hasFilters
            ? "No opportunities match your search."
            : "No opportunities found."}
        </p>
      )}

      {!loading && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {result.items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
            >
              <span
                className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                  typeStyles[item.type] || "bg-slate-100 text-slate-700"
                }`}
              >
                {item.type}
              </span>

              <h2 className="mt-3 text-lg font-semibold text-slate-800">
                {item.title}
              </h2>
              <p className="text-sm text-slate-500">{item.organization}</p>

              <div className="mt-4 space-y-1 text-sm text-slate-600">
                <p>Location: {item.location}</p>
                {item.category && <p>Category: {item.category}</p>}
                <p>Deadline: {formatDate(item.deadline)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Opportunities;