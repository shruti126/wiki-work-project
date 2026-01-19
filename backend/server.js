import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

// Routes & Middleware
import documentRoutes from "./routes/document.routes.js";
import annotationRoutes from "./routes/annotation.routes.js";
import errorHandler from "./middlewares/error.middleware.js";

dotenv.config();
const PORT = process.env.PORT || 4000;

// --------------------
// Express App
// --------------------
const app = express();

// --------------------
// Middleware
// --------------------
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});

// --------------------
// Routes
// --------------------
app.use("/api/documents", documentRoutes);
app.use("/api/annotations", annotationRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// Error handler
app.use(errorHandler);

// --------------------
// HTTP Server + Socket.IO
// --------------------
const server = createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "*", // frontend URL later
    methods: ["GET", "POST"]
  }
});

// --------------------
// Socket.IO logic
// --------------------
io.on("connection", (socket) => {
  console.log("🟢 New client connected:", socket.id);

  socket.on("join-document", (documentId) => {
    socket.join(documentId);
    console.log(`📄 Socket joined document room: ${documentId}`);
  });

  socket.on("new-annotation", (annotation) => {
    // Send to all users in same document
    socket.to(annotation.documentId).emit("annotation-added", annotation);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Client disconnected:", socket.id);
  });
});

// --------------------
// MongoDB + Server Start
// --------------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    server.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });
