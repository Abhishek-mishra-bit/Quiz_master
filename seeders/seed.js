import sequelize from "../config/database.js";
import Question from "../models/Question.js";

const questions = [
  // Science - Easy
  {
    questionText: "What is the chemical symbol for water?",
    category: "Science",
    difficulty: "Easy",
    correctAnswer: "H2O",
    option1: "H2O",
    option2: "CO2",
    option3: "O2",
    option4: "H2",
  },
  {
    questionText: "How many planets are in our solar system?",
    category: "Science",
    difficulty: "Easy",
    correctAnswer: "8",
    option1: "7",
    option2: "8",
    option3: "9",
    option4: "10",
  },
  {
    questionText: "What gas do plants absorb from the atmosphere?",
    category: "Science",
    difficulty: "Easy",
    correctAnswer: "Carbon Dioxide",
    option1: "Oxygen",
    option2: "Nitrogen",
    option3: "Carbon Dioxide",
    option4: "Hydrogen",
  },
  {
    questionText: "What is the largest organ in the human body?",
    category: "Science",
    difficulty: "Easy",
    correctAnswer: "Skin",
    option1: "Heart",
    option2: "Liver",
    option3: "Skin",
    option4: "Brain",
  },
  {
    questionText: "What is the speed of light?",
    category: "Science",
    difficulty: "Easy",
    correctAnswer: "299,792 km/s",
    option1: "299,792 km/s",
    option2: "150,000 km/s",
    option3: "500,000 km/s",
    option4: "100,000 km/s",
  },

  // Science - Medium
  {
    questionText: "What is the powerhouse of the cell?",
    category: "Science",
    difficulty: "Medium",
    correctAnswer: "Mitochondria",
    option1: "Nucleus",
    option2: "Mitochondria",
    option3: "Ribosome",
    option4: "Chloroplast",
  },
  {
    questionText: "What is the most abundant gas in Earth's atmosphere?",
    category: "Science",
    difficulty: "Medium",
    correctAnswer: "Nitrogen",
    option1: "Oxygen",
    option2: "Carbon Dioxide",
    option3: "Nitrogen",
    option4: "Argon",
  },
  {
    questionText: "What is the pH of pure water?",
    category: "Science",
    difficulty: "Medium",
    correctAnswer: "7",
    option1: "5",
    option2: "7",
    option3: "9",
    option4: "14",
  },
  {
    questionText: "What type of bond holds water molecules together?",
    category: "Science",
    difficulty: "Medium",
    correctAnswer: "Hydrogen bonds",
    option1: "Ionic bonds",
    option2: "Covalent bonds",
    option3: "Hydrogen bonds",
    option4: "Metallic bonds",
  },
  {
    questionText: "What is the atomic number of carbon?",
    category: "Science",
    difficulty: "Medium",
    correctAnswer: "6",
    option1: "4",
    option2: "6",
    option3: "8",
    option4: "12",
  },

  // Science - Hard
  {
    questionText: "What is the Heisenberg Uncertainty Principle?",
    category: "Science",
    difficulty: "Hard",
    correctAnswer: "Cannot know position and momentum simultaneously",
    option1: "Energy cannot be created or destroyed",
    option2: "Cannot know position and momentum simultaneously",
    option3: "Light behaves as both wave and particle",
    option4: "Entropy always increases",
  },
  {
    questionText: "What is the half-life of Carbon-14?",
    category: "Science",
    difficulty: "Hard",
    correctAnswer: "5,730 years",
    option1: "5,730 years",
    option2: "10,000 years",
    option3: "1,000 years",
    option4: "50,000 years",
  },

  // History - Easy
  {
    questionText: "Who was the first President of the USA?",
    category: "History",
    difficulty: "Easy",
    correctAnswer: "George Washington",
    option1: "Thomas Jefferson",
    option2: "George Washington",
    option3: "Abraham Lincoln",
    option4: "John Adams",
  },
  {
    questionText: "In which year did World War II end?",
    category: "History",
    difficulty: "Easy",
    correctAnswer: "1945",
    option1: "1943",
    option2: "1944",
    option3: "1945",
    option4: "1946",
  },
  {
    questionText: "Who discovered America?",
    category: "History",
    difficulty: "Easy",
    correctAnswer: "Christopher Columbus",
    option1: "Christopher Columbus",
    option2: "Amerigo Vespucci",
    option3: "Leif Erikson",
    option4: "Marco Polo",
  },

  // History - Medium
  {
    questionText: "What year did the Berlin Wall fall?",
    category: "History",
    difficulty: "Medium",
    correctAnswer: "1989",
    option1: "1987",
    option2: "1989",
    option3: "1991",
    option4: "1985",
  },
  {
    questionText: "Who was the first woman to win a Nobel Prize?",
    category: "History",
    difficulty: "Medium",
    correctAnswer: "Marie Curie",
    option1: "Marie Curie",
    option2: "Mother Teresa",
    option3: "Jane Addams",
    option4: "Rosalind Franklin",
  },

  // History - Hard
  {
    questionText: "What was the capital of the Byzantine Empire?",
    category: "History",
    difficulty: "Hard",
    correctAnswer: "Constantinople",
    option1: "Athens",
    option2: "Rome",
    option3: "Constantinople",
    option4: "Alexandria",
  },

  // Fun Facts - Easy
  {
    questionText: "What is the largest mammal in the world?",
    category: "Fun Facts",
    difficulty: "Easy",
    correctAnswer: "Blue Whale",
    option1: "Elephant",
    option2: "Blue Whale",
    option3: "Giraffe",
    option4: "Polar Bear",
  },
  {
    questionText: "How many colors are in a rainbow?",
    category: "Fun Facts",
    difficulty: "Easy",
    correctAnswer: "7",
    option1: "5",
    option2: "6",
    option3: "7",
    option4: "8",
  },

  // Fun Facts - Medium
  {
    questionText: "What is the only mammal capable of true flight?",
    category: "Fun Facts",
    difficulty: "Medium",
    correctAnswer: "Bat",
    option1: "Flying Squirrel",
    option2: "Bat",
    option3: "Sugar Glider",
    option4: "Flying Lemur",
  },

  // Geography - Easy
  {
    questionText: "What is the capital of France?",
    category: "Geography",
    difficulty: "Easy",
    correctAnswer: "Paris",
    option1: "London",
    option2: "Berlin",
    option3: "Paris",
    option4: "Madrid",
  },
  {
    questionText: "Which is the largest ocean?",
    category: "Geography",
    difficulty: "Easy",
    correctAnswer: "Pacific Ocean",
    option1: "Atlantic Ocean",
    option2: "Indian Ocean",
    option3: "Pacific Ocean",
    option4: "Arctic Ocean",
  },

  // Geography - Medium
  {
    questionText: "What is the longest river in the world?",
    category: "Geography",
    difficulty: "Medium",
    correctAnswer: "Nile",
    option1: "Amazon",
    option2: "Nile",
    option3: "Yangtze",
    option4: "Mississippi",
  },

  // Technology - Easy
  {
    questionText: "What does CPU stand for?",
    category: "Technology",
    difficulty: "Easy",
    correctAnswer: "Central Processing Unit",
    option1: "Central Processing Unit",
    option2: "Computer Personal Unit",
    option3: "Central Program Utility",
    option4: "Computer Processing Unit",
  },
  {
    questionText: "Who founded Microsoft?",
    category: "Technology",
    difficulty: "Easy",
    correctAnswer: "Bill Gates",
    option1: "Steve Jobs",
    option2: "Bill Gates",
    option3: "Mark Zuckerberg",
    option4: "Elon Musk",
  },

  // Technology - Medium
  {
    questionText: "What year was the first iPhone released?",
    category: "Technology",
    difficulty: "Medium",
    correctAnswer: "2007",
    option1: "2005",
    option2: "2006",
    option3: "2007",
    option4: "2008",
  },

  // Technology - Hard
  {
    questionText: "What does REST stand for in web development?",
    category: "Technology",
    difficulty: "Hard",
    correctAnswer: "Representational State Transfer",
    option1: "Remote State Transfer",
    option2: "Representational State Transfer",
    option3: "Relational State Transfer",
    option4: "Remote System Transfer",
  },
];

async function seedDatabase() {
  try {
    await sequelize.authenticate();
    console.log("✓ Database connected");

    await sequelize.sync({ force: false });
    console.log("✓ Database synced");

    await Question.bulkCreate(questions);
    console.log(`✓ Seeded ${questions.length} questions`);

    console.log("\n✅ Database seeding completed successfully!\n");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();

export default seedDatabase;
