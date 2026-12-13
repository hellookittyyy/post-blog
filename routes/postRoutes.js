const express = require("express");
const postController = require("../controllers/postController");

const router = express.Router();

// Для маршрутів з :id спочатку знаходимо пост
router.param("id", postController.loadPost);

router.get("/", postController.showPosts);
router.post("/posts", postController.createPost);
router.get("/posts/:id/edit", postController.showEditForm);
router.post("/posts/:id/edit", postController.updatePost);
router.post("/posts/:id/delete", postController.deletePost);

module.exports = router;
