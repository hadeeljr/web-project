require("dotenv").config();

//const path = require("path");
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const app = express();
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}
const authMiddleware = require("./middleware/authMiddleware");
const gameRoutes = require("./routes/gameRoutes");

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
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
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24,
    },
  }),
);
app.use("/api/auth", authRoutes);
app.use("/api/games", gameRoutes);

// Temporary protected route
app.get("/api/protected", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "You are authenticated!",
    userId: req.session.userId,
  });
});

/*
app.use(express.static(path.join(__dirname, "../dist")));

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "../dist/index.html"));
});*/

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.get("/", (req, res) => {
      res.send("Pixel Realm API is running!");
    });

    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();