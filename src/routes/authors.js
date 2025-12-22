const { body } = require("express-validator");

router.post(
  "/",
  body("name").notEmpty().withMessage("Name is required"),
  authorsController.createAuthor
);