import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { authRouter } from "./routes/authRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api/auth",  authRouter)
app.get("/", (req, res) => {
  res.send("Jobify backend is running 🚀");
});

const port = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server running on port: ${port}`);
  });
};

startServer();
