const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
// const mongoSanitize = require("express-mongo-sanitize");
const rateLimit = require("express-rate-limit");

const notFound = require("./middleware/notFound.middleware");
const errorHandler = require("./middleware/error.middleware");

const validate = require("./middleware/validate.middleware");

const { registerSchema } = require("./validators/auth.validator");

const authRoutes = require("./routes/auth.routes");

const genreRoutes = require("./routes/genre.routes");

const artistRoutes = require("./routes/artist.routes");

const albumRoutes = require("./routes/album.routes");

const songRoutes = require("./routes/song.routes");

const playlistRoutes = require("./routes/playlist.routes");

const favoriteRoutes = require("./routes/favorite.routes");

const historyRoutes = require("./routes/history.routes");

const dashboardRoutes = require("./routes/dashboard.routes");

const searchRoutes = require("./routes/search.routes");

const userRoutes = require("./routes/user.routes");

const profileRoutes = require("./routes/profile.routes");

const notificationRoutes = require("./routes/notification.routes");

const app = express();

/*
=========================
Security Middleware
=========================
*/

app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);

/*
=========================
Body Parsers
=========================
*/

app.use(cookieParser());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

/*
=========================
Security Protection
=========================
*/

// app.use(mongoSanitize());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

app.use(limiter);

/*
=========================
Health Check Route
=========================
*/

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Music Streaming API Running",
  });
});

/*
=========================
API Routes
=========================
*/

app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/genres", genreRoutes);

app.use("/api/v1/artists", artistRoutes);

app.use("/api/v1/albums", albumRoutes);

app.use("/api/v1/songs", songRoutes);

app.use("/api/v1/playlists", playlistRoutes);

app.use("/api/v1/favorites", favoriteRoutes);

app.use("/api/v1/history", historyRoutes);

app.use("/api/v1/dashboard", dashboardRoutes);

app.use("/api/v1/search", searchRoutes);

app.use("/api/v1/users", userRoutes);

app.use("/api/v1/profile", profileRoutes);

app.use("/api/v1/notifications", notificationRoutes);

/*
=========================
404 Middleware
=========================
*/

app.use(notFound);

/*
=========================
Global Error Middleware
=========================
*/

app.use(errorHandler);

module.exports = app;
