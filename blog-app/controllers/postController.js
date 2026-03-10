import * as postService from "../services/postService.js";

function getAllPosts(req, res) {
  try {
    const { page, limit, search, author } = req.query;
    const result = postService.getAllPosts({ page, limit, search, author });
    res.status(200).json(result);
  } catch (err) {
    console.error("getAllPosts error:", err.message);
    res.status(500).json({ error: "Failed to retrieve posts" });
  }
}

function getPostById(req, res) {
  try {
    const post = postService.getPostById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    res.status(200).json(post);
  } catch (err) {
    console.error("getPostById error:", err.message);
    res.status(500).json({ error: "Failed to retrieve post" });
  }
}

function createPost(req, res) {
  try {
    const newPost = postService.createPost(req.body);
    res.status(201).json(newPost);
  } catch (err) {
    console.error("createPost error:", err.message);
    res.status(500).json({ error: "Failed to create post" });
  }
}

function updatePost(req, res) {
  try {
    const updatedPost = postService.updatePost(req.params.id, req.body);

    if (!updatedPost) {
      return res.status(404).json({ error: "Post not found" });
    }

    res.status(200).json(updatedPost);
  } catch (err) {
    console.error("updatePost error:", err.message);
    res.status(500).json({ error: "Failed to update post" });
  }
}

function deletePost(req, res) {
  try {
    const deleted = postService.deletePost(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: "Post not found" });
    }

    res.status(204).send();
  } catch (err) {
    console.error("deletePost error:", err.message);
    res.status(500).json({ error: "Failed to delete post" });
  }
}

export { getAllPosts, getPostById, createPost, updatePost, deletePost };
