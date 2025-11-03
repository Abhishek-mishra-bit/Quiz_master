import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import sequelize from "./config/database.js";
import quizRoutes from "./routes/quizRoutes.js";
import Player from "./models/Player.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// API Routes
app.use("/api/quiz", quizRoutes);

// Serve index.html for root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Database connection and server start
const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();

    // Sync models with database
    await sequelize.sync({ alter: false });
    console.log("✓ Database models synchronized.");

    // Start server
    app.listen(PORT, () => {
      console.log(`\n🎮 Quiz Master is running!`);
      console.log(`📍 Server: http://localhost:${PORT}`);
      console.log(
        `\n💡 Tip: Make sure to run 'npm run seed' to populate questions.\n`
      );
    });
  } catch (error) {
    console.error("❌ Unable to start server:", error);
    process.exit(1);
  }
};

startServer();

export default app;
