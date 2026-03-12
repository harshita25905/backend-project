const express = require("express");
const router = express.Router();

const {
createBook,
getBooks,
getBookById,
updateBook,
deleteBook,
searchBook
} = require("../controllers/bookController");

// CREATE
router.post("/books", createBook);

// GET ALL
router.get("/books", getBooks);

// SEARCH (must come before :id)
router.get("/books/search", searchBook);

// GET BY ID
router.get("/books/:id", getBookById);

// UPDATE
router.put("/books/:id", updateBook);

// DELETE
router.delete("/books/:id", deleteBook);

module.exports = router;