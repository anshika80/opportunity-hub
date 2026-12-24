import { Link } from "react-router";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100">
      <h1 className="text-5xl font-bold text-slate-800">404</h1>
      <p className="mt-2 text-slate-600">This page does not exist.</p>
      <Link to="/dashboard" className="mt-4 text-indigo-600 hover:underline">
        Go to dashboard
      </Link>
    </div>
  );
}

export default NotFound;