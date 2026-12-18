
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const app = express();
const authMiddleware = require("./middleware/authMiddleware");
const gameRoutes = require("./routes/gameRoutes");

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());

// Session configuration
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      autoRemove: "disabled",
    }),

    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);
app.use("/api/auth", authRoutes);
app.use("/api/games", gameRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Pixel Realm API is running!");
});

// Temporary protected route
app.get("/api/protected", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "You are authenticated!",
    userId: req.session.userId,
  });
});

// Start server
const startServer = async () => {
  await connectDB();

  app.listen(process.env.PORT || 5000, () => {
    console.log(`Server running on port ${process.env.PORT || 5000}`);
  });
};

startServer();
