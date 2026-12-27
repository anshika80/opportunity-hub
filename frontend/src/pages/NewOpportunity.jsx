import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { createOpportunity } from "../services/opportunityService.js";
import { OPPORTUNITY_TYPES } from "../constants/opportunityTypes.js";

// Today's date as YYYY-MM-DD in the user's local time zone
const getToday = () => {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

function NewOpportunity() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    organization: "",
    type: "internship",
    category: "",
    location: "",
    deadline: "",
    applyLink: "",
    description: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Send optional fields only when they are filled in
    const payload = {
      title: formData.title,
      organization: formData.organization,
      type: formData.type,
      deadline: formData.deadline,
      description: formData.description,
    };
    if (formData.category.trim()) payload.category = formData.category;
    if (formData.location.trim()) payload.location = formData.location;
    if (formData.applyLink.trim()) payload.applyLink = formData.applyLink;

    try {
      await createOpportunity(payload);
      navigate("/opportunities");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-slate-800">Add opportunity</h1>
      <p className="mt-1 text-slate-600">
        Share an internship, scholarship, hackathon, research program or job.
      </p>

      {error && (
        <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
      >
        <div>
          <label className="block text-sm font-medium text-slate-700">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            maxLength={120}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Organization</label>
          <input
            type="text"
            name="organization"
            value={formData.organization}
            onChange={handleChange}
            required
            maxLength={120}
            className={inputClass}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className={`${inputClass} capitalize`}
            >
              {OPPORTUNITY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Deadline</label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              required
              min={getToday()}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Category <span className="text-slate-400">(optional)</span>
            </label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              maxLength={60}
              placeholder="e.g. Software"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Location <span className="text-slate-400">(optional)</span>
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              maxLength={100}
              placeholder="Defaults to Remote"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Apply link <span className="text-slate-400">(optional)</span>
          </label>
          <input
            type="url"
            name="applyLink"
            value={formData.applyLink}
            onChange={handleChange}
            placeholder="https://"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={5}
            maxLength={5000}
            className={inputClass}
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save opportunity"}
          </button>
          <Link to="/opportunities" className="text-sm font-medium text-slate-600 hover:underline">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

export default NewOpportunity;