const Question = require('../models/Question');
const ExamResult = require('../models/ExamResult');
const { ErrorResponse } = require('../utils/errorHandler');

// @desc    Get random questions for exam
// @route   GET /api/exam/questions
// @access  Private
exports.getQuestions = async (req, res, next) => {
  try {
    const questions = await Question.aggregate([{ $sample: { size: 10 } }]);
    
    if (!questions || questions.length === 0) {
      return next(new ErrorResponse('No questions found', 404));
    }

    res.status(200).json({
      success: true,
      count: questions.length,
      data: questions,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Submit exam answers
// @route   POST /api/exam/submit
// @access  Private
exports.submitExam = async (req, res, next) => {
  const { answers } = req.body;
  const userId = req.user.id;

  try {
    // Validate answers structure
    if (!Array.isArray(answers) || answers.length === 0) {
      return next(new ErrorResponse('Please provide answers', 400));
    }

    // Get all questions from the answers
    const questionIds = answers.map(answer => answer.questionId);
    const questions = await Question.find({ _id: { $in: questionIds } });

    if (questions.length !== answers.length) {
      return next(new ErrorResponse('Invalid question IDs provided', 400));
    }

    // Process answers and calculate score
    let score = 0;
    const processedAnswers = answers.map(answer => {
      const question = questions.find(q => q._id.equals(answer.questionId));
      const isCorrect = question.correctAnswer === answer.selectedOption;
      
      if (isCorrect) {
        score += 1;
      }

      return {
        questionId: answer.questionId,
        selectedOption: answer.selectedOption,
        isCorrect,
      };
    });

    // Calculate percentage score
    const totalQuestions = questions.length;
    const percentageScore = (score / totalQuestions) * 100;

    // Save exam result
    const examResult = await ExamResult.create({
      userId,
      answers: processedAnswers,
      score: percentageScore,
    });

    res.status(200).json({
      success: true,
      data: {
        score: percentageScore,
        totalQuestions,
        correctAnswers: score,
        examResultId: examResult._id,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get exam result by ID
// @route   GET /api/exam/results/:id
// @access  Private
exports.getExamResult = async (req, res, next) => {
  try {
    const examResult = await ExamResult.findById(req.params.id)
      .populate({
        path: 'answers.questionId',
        select: 'questionText options correctAnswer',
      })
      .populate({
        path: 'userId',
        select: 'name email',
      });

    if (!examResult) {
      return next(new ErrorResponse('Exam result not found', 404));
    }

    // Check if the requesting user is the owner of the result
    if (examResult.userId._id.toString() !== req.user.id) {
      return next(
        new ErrorResponse('Not authorized to access this exam result', 401)
      );
    }

    res.status(200).json({
      success: true,
      data: examResult,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all questions (for seeding/testing)
// @route   GET /api/exam/all-questions
// @access  Private
exports.getAllQuestions = async (req, res, next) => {
  try {
    const questions = await Question.find({});
    
    res.status(200).json({
      success: true,
      count: questions.length,
      data: questions,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Add sample questions (for testing)
// @route   POST /api/exam/seed-questions
// @access  Private
exports.seedQuestions = async (req, res, next) => {
  try {
    const sampleQuestions = [
      {
        questionText: "What is the capital of France?",
        options: {
          A: "London",
          B: "Berlin",
          C: "Paris",
          D: "Madrid"
        },
        correctAnswer: "C"
      },
      {
        questionText: "Which planet is known as the Red Planet?",
        options: {
          A: "Venus",
          B: "Mars",
          C: "Jupiter",
          D: "Saturn"
        },
        correctAnswer: "B"
      },
      {
        questionText: "What is 2 + 2?",
        options: {
          A: "3",
          B: "4",
          C: "5",
          D: "6"
        },
        correctAnswer: "B"
      },
      {
        questionText: "Who wrote 'Romeo and Juliet'?",
        options: {
          A: "Charles Dickens",
          B: "William Shakespeare",
          C: "Jane Austen",
          D: "Mark Twain"
        },
        correctAnswer: "B"
      },
      {
        questionText: "What is the largest ocean on Earth?",
        options: {
          A: "Atlantic Ocean",
          B: "Indian Ocean",
          C: "Arctic Ocean",
          D: "Pacific Ocean"
        },
        correctAnswer: "D"
      },
      {
        questionText: "Which element has the chemical symbol 'O'?",
        options: {
          A: "Gold",
          B: "Silver",
          C: "Oxygen",
          D: "Iron"
        },
        correctAnswer: "C"
      },
      {
        questionText: "What year did World War II end?",
        options: {
          A: "1944",
          B: "1945",
          C: "1946",
          D: "1947"
        },
        correctAnswer: "B"
      },
      {
        questionText: "Which programming language is known for its use in web development?",
        options: {
          A: "Python",
          B: "Java",
          C: "JavaScript",
          D: "C++"
        },
        correctAnswer: "C"
      },
      {
        questionText: "What is the speed of light?",
        options: {
          A: "300,000 km/s",
          B: "150,000 km/s",
          C: "299,792,458 m/s",
          D: "186,000 miles/s"
        },
        correctAnswer: "C"
      },
      {
        questionText: "Which country is home to the kangaroo?",
        options: {
          A: "New Zealand",
          B: "South Africa",
          C: "Australia",
          D: "Argentina"
        },
        correctAnswer: "C"
      },
      {
        questionText: "What is the smallest prime number?",
        options: {
          A: "0",
          B: "1",
          C: "2",
          D: "3"
        },
        correctAnswer: "C"
      },
      {
        questionText: "Which organ in the human body produces insulin?",
        options: {
          A: "Liver",
          B: "Pancreas",
          C: "Kidney",
          D: "Heart"
        },
        correctAnswer: "B"
      },
      {
        questionText: "What is the currency of Japan?",
        options: {
          A: "Yuan",
          B: "Won",
          C: "Yen",
          D: "Rupee"
        },
        correctAnswer: "C"
      },
      {
        questionText: "Which mountain range contains Mount Everest?",
        options: {
          A: "Andes",
          B: "Rocky Mountains",
          C: "Alps",
          D: "Himalayas"
        },
        correctAnswer: "D"
      },
      {
        questionText: "What does 'HTML' stand for?",
        options: {
          A: "Hypertext Markup Language",
          B: "High-level Text Management Language",
          C: "Home Tool Markup Language",
          D: "Hyperlink and Text Markup Language"
        },
        correctAnswer: "A"
      }
    ];

    // Clear existing questions first
    await Question.deleteMany({});
    
    // Insert sample questions
    const questions = await Question.insertMany(sampleQuestions);
    
    res.status(200).json({
      success: true,
      count: questions.length,
      data: questions,
      message: 'Sample questions seeded successfully'
    });
  } catch (err) {
    next(err);
  }
};
