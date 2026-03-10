import express from "express";
import postRoutes from "./routes/postRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/posts", postRoutes);

app.get("/api", (req, res) => {
  res.status(200).json({ health: "GET /api/health" });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Blog API is running" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Blog API server is running at http://localhost:${PORT}/api`);
});

export default app;
