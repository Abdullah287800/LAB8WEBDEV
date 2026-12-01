let books = [ 
    { id: 1, title: "Book1", author: "mark", year: 2006, available: true },
    { id: 2, title: "Book2", author: "mohammed", year: 1992, available: true }
];
let nextbookId = 3;

const express = require('express');
const app = express();

app.use(express.json());

app.get("/books", (req, res) => {
    res.send(books);
});

app.get("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  let book = null;

  for (let i = 0; i < books.length; i++) {
    if (books[i].id === id) {
      book = books[i];
      break;
    }
  }

  if (!book) {
    return res.status(404).send("Book not found");
  }

  res.send(book);
});

app.post("/books", (req, res) => {
    if (!req.body || !req.body.title || !req.body.author) {
        return res.status(400).send("Title and author are required");
    }

    const newBook = {
        id: nextbookId++,
        title: req.body.title,
        author: req.body.author,
        year: req.body.year,
        available: true
    };

    books.push(newBook);
    res.status(201).send(newBook);
});

app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const newBooks = [];
  let found = false;

  for (let i = 0; i < books.length; i++) {
    if (books[i].id === id) {
      found = true; 
    } else {
      newBooks.push(books[i]); 
    }
  }

  if (!found) {
    return res.status(404).send("Book not found");
  }

  books = newBooks;
  res.send("Book deleted");
});

app.listen(5000, () => {
  console.log("Server running on 5000");
});