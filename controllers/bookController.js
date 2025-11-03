// controllers/bookController.js
const Book = require('../models/Book');

// 🧾 Show all books (for HTML view)
exports.index = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.render('index', { books });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

// 📚 API: Get all books (JSON)
exports.apiList = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};

// ➕ New book form (HTML)
exports.newForm = (req, res) => {
  res.render('books/new');
};

// 🧩 Create new book (form or API)
exports.create = async (req, res) => {
  try {
    const { title, author, price, stock } = req.body;
    const book = new Book({ title, author, price, stock });
    await book.save();

    // JSON request হলে JSON রেসপন্স দেবে
    if (req.is('application/json') || req.headers.accept?.includes('application/json')) {
      return res.status(201).json(book);
    }

    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.status(400).send('Bad Request');
  }
};

// 🔍 Show single book (HTML)
exports.show = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).send('Book Not Found');
    res.render('books/show', { book });
  } catch (error) {
    res.status(400).send('Bad Request');
  }
};

// ✏️ Edit form (HTML)
exports.editForm = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).send('Book Not Found');
    res.render('books/edit', { book });
  } catch (error) {
    res.status(400).send('Bad Request');
  }
};

// 🔄 Update book (form or API)
exports.update = async (req, res) => {
  try {
    const { title, author, price, stock } = req.body;
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, price, stock },
      { new: true, runValidators: true }
    );

    if (!book) return res.status(404).send('Book Not Found');

    if (req.is('application/json') || req.headers.accept?.includes('application/json')) {
      return res.json(book);
    }

    res.redirect('/');
  } catch (error) {
    res.status(400).send('Bad Request');
  }
};

// ❌ Delete book (form or API)
exports.delete = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).send('Book Not Found');

    if (req.is('application/json') || req.headers.accept?.includes('application/json')) {
      return res.json({ message: 'Book deleted successfully' });
    }

    res.redirect('/');
  } catch (error) {
    res.status(400).send('Bad Request');
  }
};
