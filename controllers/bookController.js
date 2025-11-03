
const Book = require('../models/Book');

exports.index = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.render('index', { books });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

exports.apiList = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};


exports.newForm = (req, res) => {
  res.render('books/new');
}
exports.create = async (req, res) => {
  try {
    const { title, author, price, stock } = req.body;
    const book = new Book({ title, author, price, stock });
    await book.save();

    
    if (req.is('application/json') || req.headers.accept?.includes('application/json')) {
      return res.status(201).json(book);
    }

    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.status(400).send('Bad Request');
  }
};


exports.show = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).send('Book Not Found');
    res.render('books/show', { book });
  } catch (error) {
    res.status(400).send('Bad Request');
  }
};


exports.editForm = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).send('Book Not Found');
    res.render('books/edit', { book });
  } catch (error) {
    res.status(400).send('Bad Request');
  }
};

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
