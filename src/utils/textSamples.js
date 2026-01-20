// Sample texts for typing test with difficulty levels

// Easy Level Texts (Short, simple words, common vocabulary)
const easyTexts = [
  {
    id: 1,
    name: 'Easy: Simple Words',
    difficulty: 'easy',
    text: 'The cat sat on the mat. The dog ran in the park. I like to play games. We go to school every day. My friend is nice. The sun is bright. I eat food. We have fun.'
  },
  {
    id: 2,
    name: 'Easy: Daily Life',
    difficulty: 'easy',
    text: 'I wake up early. I brush my teeth. I eat breakfast. I go to work. I come home. I watch TV. I go to bed. This is my day.'
  },
  {
    id: 3,
    name: 'Easy: Family & Friends',
    difficulty: 'easy',
    text: 'My family is big. I have a mom and dad. I have two sisters. We live in a house. My friends are good. We play together. We help each other. We are happy.'
  },
  {
    id: 4,
    name: 'Easy: Colors & Numbers',
    difficulty: 'easy',
    text: 'Red, blue, green, yellow. One, two, three, four. I see colors. I count numbers. The sky is blue. The grass is green. The sun is yellow. I like colors.'
  },
  {
    id: 5,
    name: 'Easy: Food & Drinks',
    difficulty: 'easy',
    text: 'I like apples. I drink water. I eat bread. I want milk. Food is good. I am hungry. I eat lunch. I feel full.'
  }
];

// Medium Level Texts (Moderate length, varied vocabulary)
const mediumTexts = [
  {
    id: 6,
    name: 'Medium: Alphabet Speed Test',
    difficulty: 'medium',
    text: 'The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet from A to Z. Practice typing this to improve your speed and accuracy with all letters.'
  },
  {
    id: 7,
    name: 'Medium: Technology',
    difficulty: 'medium',
    text: 'Computers help us work faster and smarter. The internet connects people around the world. Smartphones have changed how we communicate. Technology makes life easier and more convenient for everyone.'
  },
  {
    id: 8,
    name: 'Medium: Education',
    difficulty: 'medium',
    text: 'Learning new things is important for personal growth. Reading books expands your knowledge and vocabulary. Schools provide education to help students succeed. Knowledge is power that opens many doors.'
  },
  {
    id: 9,
    name: 'Medium: Health',
    difficulty: 'medium',
    text: 'Exercise keeps your body healthy and strong. Eating nutritious food provides energy for daily activities. Getting enough sleep helps your mind and body recover. Taking care of yourself is very important.'
  },
  {
    id: 10,
    name: 'Medium: Nature',
    difficulty: 'medium',
    text: 'Nature provides beautiful scenery and fresh air. Trees produce oxygen that we need to breathe. Animals live in forests, oceans, and various habitats. Protecting nature is essential for our future.'
  },
  {
    id: 11,
    name: 'Medium: Travel',
    difficulty: 'medium',
    text: 'Traveling allows you to explore new places and cultures. Different countries have unique traditions and customs. Meeting new people while traveling creates lasting memories. Adventure awaits those who seek it.'
  }
];

// Hard Level Texts (Long sentences, complex vocabulary, technical terms)
const hardTexts = [
  {
    id: 12,
    name: 'Hard: Full Alphabet Test',
    difficulty: 'hard',
    text: 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z. Now try lowercase: a b c d e f g h i j k l m n o p q r s t u v w x y z. Mix them up: Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz.'
  },
  {
    id: 13,
    name: 'Hard: Programming Concepts',
    difficulty: 'hard',
    text: 'Programming is the process of creating a set of instructions that tell a computer how to perform a task. Programming can be done using a variety of computer programming languages, such as JavaScript, Python, and C++. Each language has its own unique features and syntax. Developers use these languages to build websites, mobile apps, games, and software applications that solve real-world problems.'
  },
  {
    id: 14,
    name: 'Hard: Science & Universe',
    difficulty: 'hard',
    text: 'The universe is a vast and mysterious place, filled with billions of galaxies, each containing billions of stars. Our planet Earth is just a tiny speck in this enormous cosmos. Scientists continue to explore and discover new wonders every day, pushing the boundaries of human knowledge. From the depths of the ocean to the far reaches of space, there is always something new to learn and understand.'
  },
  {
    id: 15,
    name: 'Hard: Technology Innovation',
    difficulty: 'hard',
    text: 'Technology has revolutionized the way we live, work, and communicate. From smartphones to artificial intelligence, innovations continue to shape our world. The digital age has brought unprecedented connectivity and access to information, transforming every aspect of modern life. Cloud computing, machine learning, and blockchain are just a few examples of technologies that are changing industries worldwide.'
  },
  {
    id: 16,
    name: 'Hard: Business & Finance',
    difficulty: 'hard',
    text: 'The stock market is a complex system where investors buy and sell shares of publicly traded companies. Market trends are influenced by economic indicators, company performance, and global events. Successful investing requires research, patience, and a long-term perspective. Diversification helps reduce risk by spreading investments across different asset classes and industries.'
  },
  {
    id: 17,
    name: 'Hard: Complex Vocabulary',
    difficulty: 'hard',
    text: 'Success is not final, failure is not fatal: it is the courage to continue that counts. The only way to do great work is to love what you do. If you haven\'t found it yet, keep looking. Don\'t settle. As with all matters of the heart, you\'ll know when you find it. Your limitation is only your imagination.'
  },
  {
    id: 18,
    name: 'Hard: Lorem Ipsum',
    difficulty: 'hard',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  }
];

export const sampleTexts = [...easyTexts, ...mediumTexts, ...hardTexts];

// Export by difficulty
export const getTextsByDifficulty = (difficulty) => {
  return sampleTexts.filter(text => text.difficulty === difficulty);
};

export const easyLevelTexts = easyTexts;
export const mediumLevelTexts = mediumTexts;
export const hardLevelTexts = hardTexts;

export const getRandomText = (difficulty = null) => {
  let texts = sampleTexts;
  if (difficulty) {
    texts = getTextsByDifficulty(difficulty);
  }
  const randomIndex = Math.floor(Math.random() * texts.length);
  return texts[randomIndex].text;
};


