// quizzesData.js
// مصدّر بيانات ثابتة لجميع الكويزات (اكتب أو عدّل الأسئلة كما تحب)
const quizzes = {
  1: {
    id: 1,
    category: "Physics",
    title: "Physics Fundamentals 1",
    description: "Newton's laws, motion and energy basics.",
    questions: [
      {
        question: "What is the unit of force?",
        options: ["Joule", "Newton", "Watt"],
        answer: "Newton",
      },
      {
        question: "What is acceleration due to gravity on Earth?",
        options: ["9.8 m/s²", "5 m/s²", "12 m/s²"],
        answer: "9.8 m/s²",
      },
    ],
  },
  2: {
    id: 2,
    category: "Physics",
    title: "Physics Fundamentals 2",
    description: "Work, energy and power.",
    questions: [
      {
        question: "What is energy measured in?",
        options: ["Newton", "Joule", "Watt"],
        answer: "Joule",
      },
      {
        question: "Power = ?",
        options: ["Work / time", "Force * distance", "Mass * acceleration"],
        answer: "Work / time",
      },
    ],
  },
  3: {
    id: 3,
    category: "Mathematics",
    title: "Mathematics Mastery",
    description: "Algebra and basic problems.",
    questions: [
      { question: "2 + 2 = ?", options: ["3", "4", "5"], answer: "4" },
      { question: "Square root of 16?", options: ["2", "4", "8"], answer: "4" },
    ],
  },
  4: {
    id: 4,
    category: "Computer Science",
    title: "Computer Science Basics",
    description: "CPU, binary and fundamentals.",
    questions: [
      {
        question: "What does CPU stand for?",
        options: [
          "Central Process Unit",
          "Central Processing Unit",
          "Computer Processing Unit",
        ],
        answer: "Central Processing Unit",
      },
      { question: "Binary base is?", options: ["2", "8", "10"], answer: "2" },
    ],
  },
  5: {
    id: 5,
    category: "Chemistry",
    title: "Chemistry Essentials",
    description: "Atoms, bonds and reactions.",
    questions: [
      {
        question: "An atom core is called?",
        options: ["Electron", "Nucleus", "Molecule"],
        answer: "Nucleus",
      },
      {
        question: "Water chemical formula?",
        options: ["CO2", "H2O", "O2"],
        answer: "H2O",
      },
    ],
  },
  6: {
    id: 6,
    category: "Biology",
    title: "Biology Core Concepts",
    description: "Cells, DNA and life processes.",
    questions: [
      {
        question: "DNA stands for?",
        options: [
          "Deoxyribonucleic acid",
          "Ribonucleic acid",
          "Deoxyribonucleic atoms",
        ],
        answer: "Deoxyribonucleic acid",
      },
      {
        question: "Basic unit of life?",
        options: ["Tissue", "Cell", "Organ"],
        answer: "Cell",
      },
    ],
  },
  7: {
    id: 7,
    category: "General Knowledge",
    title: "General Knowledge 1",
    description: "World and history trivia.",
    questions: [
      {
        question: "Capital of France?",
        options: ["Paris", "London", "Rome"],
        answer: "Paris",
      },
      {
        question: "The Great Pyramid is in?",
        options: ["Mexico", "Egypt", "Peru"],
        answer: "Egypt",
      },
    ],
  },
  8: {
    id: 8,
    category: "Physics",
    title: "Physics Problems",
    description: "Kinematics and simple calculations.",
    questions: [
      {
        question: "Speed = distance / ?",
        options: ["time", "mass", "force"],
        answer: "time",
      },
      {
        question: "If v=2t, acceleration = ?",
        options: ["2", "t", "0"],
        answer: "2",
      },
    ],
  },
  9: {
    id: 9,
    category: "Mathematics",
    title: "Math Challenge",
    description: "Numbers and logic.",
    questions: [
      {
        question: "What is 10 * 10?",
        options: ["100", "1000", "10"],
        answer: "100",
      },
      { question: "5^2 = ?", options: ["10", "25", "125"], answer: "25" },
    ],
  },
  10: {
    id: 10,
    category: "Computer Science",
    title: "Programming Basics",
    description: "Basics of programming concepts.",
    questions: [
      {
        question: "JS '===' means?",
        options: ["Assignment", "Strict equality", "Comparison only value"],
        answer: "Strict equality",
      },
      {
        question: "HTML stands for?",
        options: [
          "HyperText Markup Language",
          "HighText Markup Language",
          "HyperText Machine Language",
        ],
        answer: "HyperText Markup Language",
      },
    ],
  },

  11: {
    id: 11,
    category: "Computer Science",
    title: "Programming Basics",
    description: "Basics of programming concepts.",
    questions: [
      {
        question: "JS '===' means?",
        options: ["Assignment", "Strict equality", "Comparison only value"],
        answer: "Strict equality",
      },
      {
        question: "HTML stands for?",
        options: [
          "HyperText Markup Language",
          "HighText Markup Language",
          "HyperText Machine Language",
        ],
        answer: "HyperText Markup Language",
      },
    ],
  },
  12: {
    id: 12,
    category: "Computer Science",
    title: "Programming Basics",
    description: "Basics of programming concepts.",
    questions: [
      {
        question: "JS '===' means?",
        options: ["Assignment", "Strict equality", "Comparison only value"],
        answer: "Strict equality",
      },
      {
        question: "HTML stands for?",
        options: [
          "HyperText Markup Language",
          "HighText Markup Language",
          "HyperText Machine Language",
        ],
        answer: "HyperText Markup Language",
      },
    ],
  },
};
export default quizzes;
