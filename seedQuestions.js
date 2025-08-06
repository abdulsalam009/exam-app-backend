require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('./models/Question');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error('Database connection error:', err.message);
    process.exit(1);
  }
};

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
  },
  {
    questionText: "What is the main component of the Sun?",
    options: {
      A: "Helium",
      B: "Hydrogen",
      C: "Carbon",
      D: "Oxygen"
    },
    correctAnswer: "B"
  },
  {
    questionText: "In which year was the first iPhone released?",
    options: {
      A: "2006",
      B: "2007",
      C: "2008",
      D: "2009"
    },
    correctAnswer: "B"
  },
  {
    questionText: "What is the longest river in the world?",
    options: {
      A: "Amazon River",
      B: "Nile River",
      C: "Mississippi River",
      D: "Yangtze River"
    },
    correctAnswer: "B"
  },
  {
    questionText: "Which gas makes up approximately 78% of Earth's atmosphere?",
    options: {
      A: "Oxygen",
      B: "Carbon Dioxide",
      C: "Nitrogen",
      D: "Argon"
    },
    correctAnswer: "C"
  },
  {
    questionText: "Who painted 'The Starry Night'?",
    options: {
      A: "Pablo Picasso",
      B: "Leonardo da Vinci",
      C: "Vincent van Gogh",
      D: "Claude Monet"
    },
    correctAnswer: "C"
  }
];

const seedQuestions = async () => {
  try {
    await connectDB();
    
    // Clear existing questions
    await Question.deleteMany({});
    console.log('Cleared existing questions');
    
    // Insert sample questions
    const questions = await Question.insertMany(sampleQuestions);
    console.log(`Successfully seeded ${questions.length} questions`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding questions:', error);
    process.exit(1);
  }
};

seedQuestions();
