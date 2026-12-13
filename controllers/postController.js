const mongoose = require("mongoose");
const postModel = require("../models/postModel");

// Беремо з форми лише потрібні поля
function getFormData(body = {}) {
  return {
    title: body.title,
    description: body.description,
    author: body.author,
  };
}

// Перетворюємо помилки валідації на список повідомлень
function getErrors(err) {
  return Object.values(err.errors).map((error) => error.message);
}

function getAllPosts() {
  return postModel.find().sort({ createdAt: -1 });
}

// Якщо id неправильний або поста немає, показуємо 404
exports.loadPost = async (req, res, next, id) => {
  const post = mongoose.isValidObjectId(id)
    ? await postModel.findById(id)
    : null;

  if (!post) {
    return res.status(404).render("error", { message: "Post not found" });
  }

  req.post = post;
  next();
};

// GET / - усі пости та форма створення
exports.showPosts = async (req, res) => {
  const posts = await getAllPosts();
  res.render("index", { posts, formData: {}, errors: [] });
};

// POST /posts - створення
exports.createPost = async (req, res) => {
  const formData = getFormData(req.body);

  try {
    await postModel.create(formData);
  } catch (err) {
    if (err.name !== "ValidationError") throw err;
    const posts = await getAllPosts();
    return res
      .status(400)
      .render("index", { posts, formData, errors: getErrors(err) });
  }

  res.redirect("/");
};

// GET /posts/:id/edit - форма редагування
exports.showEditForm = (req, res) => {
  res.render("edit", { id: req.post.id, formData: req.post, errors: [] });
};

// POST /posts/:id/edit - збереження змін
exports.updatePost = async (req, res) => {
  const formData = getFormData(req.body);

  try {
    req.post.set(formData);
    await req.post.save();
  } catch (err) {
    if (err.name !== "ValidationError") throw err;
    return res
      .status(400)
      .render("edit", { id: req.post.id, formData, errors: getErrors(err) });
  }

  res.redirect("/");
};

// POST /posts/:id/delete - видалення
exports.deletePost = async (req, res) => {
  await req.post.deleteOne();
  res.redirect("/");
};
