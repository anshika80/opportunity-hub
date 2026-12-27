import api from "./api.js";

// Fetch a list of opportunities. Filters like search and type go in params.
export const fetchOpportunities = async (params = {}) => {
  const res = await api.get("/opportunities", { params });
  return res.data;
};

// Create a new opportunity
export const createOpportunity = async (data) => {
  const res = await api.post("/opportunities", data);
  return res.data;
};