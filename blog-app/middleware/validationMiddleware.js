function validateCreatePost(req, res, next) {
  const { title, content, author } = req.body;
  const errors = [];

  if (!title || typeof title !== "string" || title.trim() === "") {
    errors.push("title is required and must be a non-empty string");
  }

  if (!content || typeof content !== "string" || content.trim() === "") {
    errors.push("content is required and must be a non-empty string");
  }

  if (
    author !== undefined &&
    (typeof author !== "string" || author.trim() === "")
  ) {
    errors.push("author must be a non-empty string when provided");
  }

  if (errors.length > 0) {
    return res
      .status(400)
      .json({ error: "Validation failed", details: errors });
  }

  next();
}

function validateUpdatePost(req, res, next) {
  const { title, content, author } = req.body;
  const errors = [];

  if (title === undefined && content === undefined && author === undefined) {
    return res.status(400).json({
      error:
        "Request body must include at least one field to update: title, content, or author",
    });
  }

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      errors.push("title must be a non-empty string");
    }
  }

  if (content !== undefined) {
    if (typeof content !== "string" || content.trim() === "") {
      errors.push("content must be a non-empty string");
    }
  }

  if (author !== undefined) {
    if (typeof author !== "string" || author.trim() === "") {
      errors.push("author must be a non-empty string");
    }
  }

  if (errors.length > 0) {
    return res
      .status(400)
      .json({ error: "Validation failed", details: errors });
  }

  next();
}

export { validateCreatePost, validateUpdatePost };
