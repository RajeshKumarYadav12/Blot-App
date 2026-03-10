import { readPosts, writePosts } from "../utils/fileHandler.js";

function getAllPosts({ page, limit, search, author } = {}) {
  let posts = readPosts();

  if (search && search.trim() !== "") {
    const keyword = search.trim().toLowerCase();
    posts = posts.filter((post) => post.title.toLowerCase().includes(keyword));
  }

  if (author && author.trim() !== "") {
    const authorLower = author.trim().toLowerCase();
    posts = posts.filter((post) => post.author.toLowerCase() === authorLower);
  }

  const total = posts.length;

  if (page !== undefined && limit !== undefined) {
    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, parseInt(limit, 10));
    const start = (pageNum - 1) * limitNum;
    const paginated = posts.slice(start, start + limitNum);

    return {
      posts: paginated,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    };
  }

  return { posts, total };
}

function getPostById(id) {
  const posts = readPosts();
  return posts.find((p) => p.id === parseInt(id, 10)) || null;
}

function createPost({ title, content, author }) {
  const posts = readPosts();

  const newId = posts.length > 0 ? Math.max(...posts.map((p) => p.id)) + 1 : 1;
  const now = new Date().toISOString();

  const newPost = {
    id: newId,
    title: title.trim(),
    content: content.trim(),
    author: author && author.trim() !== "" ? author.trim() : "Anonymous",
    createdAt: now,
    updatedAt: now,
  };

  posts.push(newPost);
  writePosts(posts);
  return newPost;
}

function updatePost(id, { title, content, author }) {
  const posts = readPosts();
  const index = posts.findIndex((p) => p.id === parseInt(id, 10));

  if (index === -1) return null;

  const existing = posts[index];

  const updatedPost = {
    ...existing,
    title: title !== undefined ? title.trim() : existing.title,
    content: content !== undefined ? content.trim() : existing.content,
    author:
      author !== undefined
        ? author.trim() !== ""
          ? author.trim()
          : existing.author
        : existing.author,
    updatedAt: new Date().toISOString(),
  };

  posts[index] = updatedPost;
  writePosts(posts);
  return updatedPost;
}

function deletePost(id) {
  const posts = readPosts();
  const index = posts.findIndex((p) => p.id === parseInt(id, 10));

  if (index === -1) return false;

  posts.splice(index, 1);
  writePosts(posts);
  return true;
}

export { getAllPosts, getPostById, createPost, updatePost, deletePost };
