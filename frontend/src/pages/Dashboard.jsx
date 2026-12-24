import { useEffect, useState } from "react";
import api from "../services/api.js";

function Dashboard() {
  const [dbStatus, setDbStatus] = useState("checking...");

  useEffect(() => {
    api
      .get("/health")
      .then((res) => setDbStatus(res.data.database))
      .catch(() => setDbStatus("unreachable"));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
      <p className="mt-2 text-slate-600">Your opportunities will appear here.</p>
      <p className="mt-4 text-sm text-slate-500">
        Backend database: <span className="font-semibold">{dbStatus}</span>
      </p>
    </div>
  );
}

export default Dashboard;