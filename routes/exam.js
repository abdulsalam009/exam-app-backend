const express = require('express');
const router = express.Router();
const {
  getQuestions,
  submitExam,
  getExamResult,
  getAllQuestions,
  seedQuestions,
} = require('../controllers/examController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/questions', protect, getQuestions);
router.get('/all-questions', protect, getAllQuestions);
router.post('/submit', protect, submitExam);
router.get('/results/:id', protect, getExamResult);
router.post('/seed-questions', protect, seedQuestions);

module.exports = router;
