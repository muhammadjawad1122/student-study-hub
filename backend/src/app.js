import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import userRouter from "./routes/user.route.js";
import subjectRouter from "./routes/subject.route.js";
import noteRouter from "./routes/note.route.js";
import taskRouter from "./routes/task.route.js";
import dashboardRouter from "./routes/dashboard.route.js";

const app = express();

// Helps Express work correctly behind Railway's proxy.
app.set("trust proxy", 1);

// Returns allowed frontend URLs.
// CLIENT_URL can later be changed in Railway to your Vercel URL.
const getAllowedOrigins = () => {
  const localFrontend = "http://localhost:5173";

  const deployedFrontends = (process.env.CLIENT_URL || "")
    .split(",")
    .map((url) => url.trim().replace(/\/$/, ""))
    .filter(Boolean);

  return [localFrontend, ...deployedFrontends];
};

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow tools such as browser address bar, Postman, and Railway health checks.
      if (!origin) {
        return callback(null, true);
      }

      const normalizedOrigin = origin.replace(/\/$/, "");
      const allowedOrigins = getAllowedOrigins();

      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      return callback(
        new Error(`CORS policy does not allow access from: ${origin}`)
      );
    },

    credentials: true,

    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

    allowedHeaders: [
      "Origin",
      "X-Requested-With",
      "Content-Type",
      "Accept",
      "Authorization",
    ],
  })
);

// Parse incoming JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health route for Railway deployment testing
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student Study Hub API is running",
  });
});

// API routes
app.use("/api/v1/users", userRouter);
app.use("/api/v1/subjects", subjectRouter);
app.use("/api/v1/notes", noteRouter);
app.use("/api/v1/tasks", taskRouter);
app.use("/api/v1/dashboard", dashboardRouter);

// Error handler
app.use((err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message: err.message || "Server error",
  });
});

export { app };