const express = require("express");
const axios = require("axios");
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

public_users.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  if (!isValid(username)) {
    return res.status(409).json({ message: "User already exists" });
  }

  users.push({ username, password });
  return res
    .status(200)
    .json({ message: "User successfully registered. Now you can login" });
});

// Get the book list available in the shop
public_users.get("/books", function (req, res) {
  return res.status(200).json(books);
});

// Task 10: Get all books using async/await + Axios
public_users.get("/", async function (req, res) {
  try {
    const response = await axios.get("http://127.0.0.1:5000/books");
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch books" });
  }
});

// Get book details based on ISBN
public_users.get("/isbn/:isbn", function (req, res) {
  const isbn = req.params.isbn;
  // Task 11: Search by ISBN using Promises + Axios
  axios
    .get("http://127.0.0.1:5000/books")
    .then((response) => res.status(200).json(response.data[isbn]))
    .catch(() =>
      res.status(500).json({ message: "Unable to fetch book by ISBN" }),
    );
});

// Get book details based on author
public_users.get("/author/:author", function (req, res) {
  const author = req.params.author.toLowerCase();
  // Task 12: Search by Author using Promises + Axios
  axios
    .get("http://127.0.0.1:5000/books")
    .then((response) => {
      const filteredBooks = Object.fromEntries(
        Object.entries(response.data).filter(
          ([, book]) => book.author.toLowerCase() === author,
        ),
      );
      return res.status(200).json(filteredBooks);
    })
    .catch(() =>
      res.status(500).json({ message: "Unable to fetch books by author" }),
    );
});

// Get all books based on title
public_users.get("/title/:title", function (req, res) {
  const title = req.params.title.toLowerCase();
  // Task 13: Search by Title using Promises + Axios
  axios
    .get("http://127.0.0.1:5000/books")
    .then((response) => {
      const filteredBooks = Object.fromEntries(
        Object.entries(response.data).filter(
          ([, book]) => book.title.toLowerCase() === title,
        ),
      );
      return res.status(200).json(filteredBooks);
    })
    .catch(() =>
      res.status(500).json({ message: "Unable to fetch books by title" }),
    );
});

//  Get book review
public_users.get("/review/:isbn", function (req, res) {
  const isbn = req.params.isbn;
  return res.status(200).json(books[isbn].reviews);
});

module.exports.general = public_users;
