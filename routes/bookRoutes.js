// routes/bookRoutes.js
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// 🧭 HTML Routes
router.get('/', bookController.index);                // সব বই দেখাবে
router.get('/books/new', bookController.newForm);     // নতুন বই যোগ ফর্ম
router.post('/books', bookController.create);         // বই যোগ করা
router.get('/books/:id', bookController.show);        // নির্দিষ্ট বই দেখা
router.get('/books/:id/edit', bookController.editForm); // বই এডিট ফর্ম
router.put('/books/:id', bookController.update);      // বই আপডেট করা
router.delete('/books/:id', bookController.delete);   // বই মুছে ফেলা

// 💡 JSON API Routes
router.get('/api/books', bookController.apiList);     // সব বই JSON আকারে
router.post('/api/books', bookController.create);     // নতুন বই (API)
router.get('/api/books/:id', async (req, res) => {
  try {
    const Book = require('../models/Book');
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Not found' });
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: 'Bad request' });
  }
});
router.put('/api/books/:id', bookController.update);  // বই আপডেট (API)
router.delete('/api/books/:id', bookController.delete); // বই ডিলিট (API)

module.exports = router;
