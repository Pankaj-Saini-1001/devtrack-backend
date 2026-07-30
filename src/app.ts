import express from "express";
import routes from "./routes";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", routes);

// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "DevTrack Backend API is running",
  });
});

export default app;