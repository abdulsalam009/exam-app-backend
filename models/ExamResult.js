const mongoose = require('mongoose');

const ExamResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  answers: [
    {
      questionId: {
        type: mongoose.Schema.ObjectId,
        ref: 'Question',
        required: true,
      },
      selectedOption: {
        type: String,
        required: true,
        enum: ['A', 'B', 'C', 'D'],
      },
      isCorrect: {
        type: Boolean,
        required: true,
      },
    },
  ],
  score: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('ExamResult', ExamResultSchema);
