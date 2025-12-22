router.post(
  "/",
  body("title").notEmpty(),
  body("content").notEmpty(),
  body("authorId").isInt(),
  postsController.createPost
);
