import mongoose from "mongoose";

const DB_STATES = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

export const getHealth = (req, res) => {
  res.json({
    status: "ok",
    database: DB_STATES[mongoose.connection.readyState],
  });
};