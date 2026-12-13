require("dotenv").config({ quiet: true });
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const postRoutes = require("./routes/postRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/post-blog";

// Шаблонізатор
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Статичні файли та дані з форм
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

app.use("/", postRoutes);

// Сторінку не знайдено
app.use((req, res) => {
  res.status(404).render("error", { message: "Page not found" });
});

// Помилка сервера
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("error", { message: "Something went wrong" });
});

// Сервер запускається лише після підключення до бази
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running: http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
