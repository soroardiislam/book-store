
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');


router.get('/', bookController.index);               
router.get('/books/new', bookController.newForm);     
router.post('/books', bookController.create);         
router.get('/books/:id', bookController.show);        
router.get('/books/:id/edit', bookController.editForm); 
router.put('/books/:id', bookController.update);      
router.delete('/books/:id', bookController.delete);   


router.get('/api/books', bookController.apiList);     
router.post('/api/books', bookController.create);     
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
router.put('/api/books/:id', bookController.update); 
router.delete('/api/books/:id', bookController.delete); 

module.exports = router;
