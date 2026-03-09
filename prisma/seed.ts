import { PrismaClient, ChallengeType } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Delete in dependency order
  await prisma.challengeProgress.deleteMany({});
  await prisma.challengeOption.deleteMany({});
  await prisma.challenge.deleteMany({});
  await prisma.lesson.deleteMany({});
  await prisma.unit.deleteMany({});
  await prisma.userProgress.deleteMany({});
  await prisma.course.deleteMany({});

  // Courses
  await prisma.course.createMany({
    skipDuplicates: true,
    data: [
      { id: 1, title: "Spanish", imageSrc: "/flags/es.svg" },
      { id: 2, title: "Japanese", imageSrc: "/flags/jp.svg" },
      { id: 3, title: "Italian", imageSrc: "/flags/it.svg" },
      { id: 4, title: "French", imageSrc: "/flags/fr.svg" },
    ],
  });

  // Units
  await prisma.unit.createMany({
    skipDuplicates: true,
    data: [
      { id: 1, courseId: 1, title: "Unit 1 — Basics", description: "Learn essential Spanish words and phrases", order: 1 },
      { id: 2, courseId: 1, title: "Unit 2 — Sentences", description: "Start forming simple Spanish sentences", order: 2 },
      { id: 3, courseId: 2, title: "Unit 1 — Hiragana & Basics", description: "Learn foundational Japanese words", order: 1 },
      { id: 4, courseId: 2, title: "Unit 2 — Daily Life", description: "Japanese words for everyday situations", order: 2 },
      { id: 5, courseId: 3, title: "Unit 1 — Basics", description: "Learn essential Italian words and phrases", order: 1 },
      { id: 6, courseId: 3, title: "Unit 2 — Food & Places", description: "Italian vocabulary for food and locations", order: 2 },
      { id: 7, courseId: 4, title: "Unit 1 — Basics", description: "Learn essential French words and phrases", order: 1 },
      { id: 8, courseId: 4, title: "Unit 2 — Conversation", description: "French phrases for everyday conversation", order: 2 },
    ],
  });

  // Lessons
  const lessons = [
    // Unit 1 (Spanish Basics)
    { id: 1, unitId: 1, title: "Nouns", order: 1 },
    { id: 2, unitId: 1, title: "Verbs", order: 2 },
    { id: 3, unitId: 1, title: "Greetings", order: 3 },
    { id: 4, unitId: 1, title: "Numbers", order: 4 },
    { id: 5, unitId: 1, title: "Colors", order: 5 },
    // Unit 2 (Spanish Sentences)
    { id: 6, unitId: 2, title: "Present Tense", order: 1 },
    { id: 7, unitId: 2, title: "Past Tense", order: 2 },
    { id: 8, unitId: 2, title: "Questions", order: 3 },
    { id: 9, unitId: 2, title: "Adjectives", order: 4 },
    { id: 10, unitId: 2, title: "Future Tense", order: 5 },
    // Unit 3 (Japanese Basics)
    { id: 11, unitId: 3, title: "Basic Words", order: 1 },
    { id: 12, unitId: 3, title: "Greetings", order: 2 },
    { id: 13, unitId: 3, title: "Numbers", order: 3 },
    { id: 14, unitId: 3, title: "Animals", order: 4 },
    { id: 15, unitId: 3, title: "Food", order: 5 },
    // Unit 4 (Japanese Daily Life)
    { id: 16, unitId: 4, title: "At the Store", order: 1 },
    { id: 17, unitId: 4, title: "Directions", order: 2 },
    { id: 18, unitId: 4, title: "Time", order: 3 },
    { id: 19, unitId: 4, title: "Weather", order: 4 },
    { id: 20, unitId: 4, title: "Family", order: 5 },
    // Unit 5 (Italian Basics)
    { id: 21, unitId: 5, title: "Nouns", order: 1 },
    { id: 22, unitId: 5, title: "Greetings", order: 2 },
    { id: 23, unitId: 5, title: "Numbers", order: 3 },
    { id: 24, unitId: 5, title: "Colors", order: 4 },
    { id: 25, unitId: 5, title: "Animals", order: 5 },
    // Unit 6 (Italian Food & Places)
    { id: 26, unitId: 6, title: "Food", order: 1 },
    { id: 27, unitId: 6, title: "Drinks", order: 2 },
    { id: 28, unitId: 6, title: "At the Restaurant", order: 3 },
    { id: 29, unitId: 6, title: "In the City", order: 4 },
    { id: 30, unitId: 6, title: "Transport", order: 5 },
    // Unit 7 (French Basics)
    { id: 31, unitId: 7, title: "Nouns", order: 1 },
    { id: 32, unitId: 7, title: "Greetings", order: 2 },
    { id: 33, unitId: 7, title: "Numbers", order: 3 },
    { id: 34, unitId: 7, title: "Colors", order: 4 },
    { id: 35, unitId: 7, title: "Animals", order: 5 },
    // Unit 8 (French Conversation)
    { id: 36, unitId: 8, title: "Introductions", order: 1 },
    { id: 37, unitId: 8, title: "At the Café", order: 2 },
    { id: 38, unitId: 8, title: "Directions", order: 3 },
    { id: 39, unitId: 8, title: "Shopping", order: 4 },
    { id: 40, unitId: 8, title: "Time", order: 5 },
  ];

  await prisma.lesson.createMany({ skipDuplicates: true, data: lessons });

  // Phase 1 — Spanish Unit 1 (Challenges 1–15, Options 1–45)
  const challenges: { id: number; lessonId: number; type: ChallengeType; question: string; order: number }[] = [];
  const challengeOptions: { id: number; challengeId: number; text: string; correct: boolean; imageSrc: string | null; audioSrc: string | null }[] = [];

  // Lesson 1: Nouns (el hombre, la mujer, el niño)
  challenges.push(
    { id: 1, lessonId: 1, type: ChallengeType.SELECT, question: "el hombre", order: 1 },
    { id: 2, lessonId: 1, type: ChallengeType.SELECT, question: "la mujer", order: 2 },
    { id: 3, lessonId: 1, type: ChallengeType.SELECT, question: "el niño", order: 3 },
  );
  challengeOptions.push(
    { id: 1, challengeId: 1, text: "the man", correct: true, imageSrc: "/man.svg", audioSrc: null },
    { id: 2, challengeId: 1, text: "the woman", correct: false, imageSrc: "/woman.svg", audioSrc: null },
    { id: 3, challengeId: 1, text: "the child", correct: false, imageSrc: "/robot.svg", audioSrc: null },
    { id: 4, challengeId: 2, text: "the man", correct: false, imageSrc: "/man.svg", audioSrc: null },
    { id: 5, challengeId: 2, text: "the woman", correct: true, imageSrc: "/woman.svg", audioSrc: null },
    { id: 6, challengeId: 2, text: "the child", correct: false, imageSrc: "/robot.svg", audioSrc: null },
    { id: 7, challengeId: 3, text: "the man", correct: false, imageSrc: "/man.svg", audioSrc: null },
    { id: 8, challengeId: 3, text: "the woman", correct: false, imageSrc: "/woman.svg", audioSrc: null },
    { id: 9, challengeId: 3, text: "the child", correct: true, imageSrc: "/robot.svg", audioSrc: null },
  );

  // Lesson 2: Verbs (comer, correr, hablar)
  challenges.push(
    { id: 4, lessonId: 2, type: ChallengeType.SELECT, question: "comer", order: 1 },
    { id: 5, lessonId: 2, type: ChallengeType.SELECT, question: "correr", order: 2 },
    { id: 6, lessonId: 2, type: ChallengeType.SELECT, question: "hablar", order: 3 },
  );
  challengeOptions.push(
    { id: 10, challengeId: 4, text: "to eat", correct: true, imageSrc: null, audioSrc: null },
    { id: 11, challengeId: 4, text: "to run", correct: false, imageSrc: null, audioSrc: null },
    { id: 12, challengeId: 4, text: "to speak", correct: false, imageSrc: null, audioSrc: null },
    { id: 13, challengeId: 5, text: "to eat", correct: false, imageSrc: null, audioSrc: null },
    { id: 14, challengeId: 5, text: "to run", correct: true, imageSrc: null, audioSrc: null },
    { id: 15, challengeId: 5, text: "to speak", correct: false, imageSrc: null, audioSrc: null },
    { id: 16, challengeId: 6, text: "to eat", correct: false, imageSrc: null, audioSrc: null },
    { id: 17, challengeId: 6, text: "to run", correct: false, imageSrc: null, audioSrc: null },
    { id: 18, challengeId: 6, text: "to speak", correct: true, imageSrc: null, audioSrc: null },
  );

  // Lesson 3: Greetings (hola, adiós, gracias)
  challenges.push(
    { id: 7, lessonId: 3, type: ChallengeType.SELECT, question: "hola", order: 1 },
    { id: 8, lessonId: 3, type: ChallengeType.SELECT, question: "adiós", order: 2 },
    { id: 9, lessonId: 3, type: ChallengeType.SELECT, question: "gracias", order: 3 },
  );
  challengeOptions.push(
    { id: 19, challengeId: 7, text: "hello", correct: true, imageSrc: null, audioSrc: null },
    { id: 20, challengeId: 7, text: "goodbye", correct: false, imageSrc: null, audioSrc: null },
    { id: 21, challengeId: 7, text: "thank you", correct: false, imageSrc: null, audioSrc: null },
    { id: 22, challengeId: 8, text: "hello", correct: false, imageSrc: null, audioSrc: null },
    { id: 23, challengeId: 8, text: "goodbye", correct: true, imageSrc: null, audioSrc: null },
    { id: 24, challengeId: 8, text: "thank you", correct: false, imageSrc: null, audioSrc: null },
    { id: 25, challengeId: 9, text: "hello", correct: false, imageSrc: null, audioSrc: null },
    { id: 26, challengeId: 9, text: "goodbye", correct: false, imageSrc: null, audioSrc: null },
    { id: 27, challengeId: 9, text: "thank you", correct: true, imageSrc: null, audioSrc: null },
  );

  // Lesson 4: Numbers (uno, dos, tres)
  challenges.push(
    { id: 10, lessonId: 4, type: ChallengeType.SELECT, question: "uno", order: 1 },
    { id: 11, lessonId: 4, type: ChallengeType.SELECT, question: "dos", order: 2 },
    { id: 12, lessonId: 4, type: ChallengeType.SELECT, question: "tres", order: 3 },
  );
  challengeOptions.push(
    { id: 28, challengeId: 10, text: "one", correct: true, imageSrc: null, audioSrc: null },
    { id: 29, challengeId: 10, text: "two", correct: false, imageSrc: null, audioSrc: null },
    { id: 30, challengeId: 10, text: "three", correct: false, imageSrc: null, audioSrc: null },
    { id: 31, challengeId: 11, text: "one", correct: false, imageSrc: null, audioSrc: null },
    { id: 32, challengeId: 11, text: "two", correct: true, imageSrc: null, audioSrc: null },
    { id: 33, challengeId: 11, text: "three", correct: false, imageSrc: null, audioSrc: null },
    { id: 34, challengeId: 12, text: "one", correct: false, imageSrc: null, audioSrc: null },
    { id: 35, challengeId: 12, text: "two", correct: false, imageSrc: null, audioSrc: null },
    { id: 36, challengeId: 12, text: "three", correct: true, imageSrc: null, audioSrc: null },
  );

  // Lesson 5: Colors (rojo, azul, verde)
  challenges.push(
    { id: 13, lessonId: 5, type: ChallengeType.SELECT, question: "rojo", order: 1 },
    { id: 14, lessonId: 5, type: ChallengeType.SELECT, question: "azul", order: 2 },
    { id: 15, lessonId: 5, type: ChallengeType.SELECT, question: "verde", order: 3 },
  );
  challengeOptions.push(
    { id: 37, challengeId: 13, text: "red", correct: true, imageSrc: null, audioSrc: null },
    { id: 38, challengeId: 13, text: "blue", correct: false, imageSrc: null, audioSrc: null },
    { id: 39, challengeId: 13, text: "green", correct: false, imageSrc: null, audioSrc: null },
    { id: 40, challengeId: 14, text: "red", correct: false, imageSrc: null, audioSrc: null },
    { id: 41, challengeId: 14, text: "blue", correct: true, imageSrc: null, audioSrc: null },
    { id: 42, challengeId: 14, text: "green", correct: false, imageSrc: null, audioSrc: null },
    { id: 43, challengeId: 15, text: "red", correct: false, imageSrc: null, audioSrc: null },
    { id: 44, challengeId: 15, text: "blue", correct: false, imageSrc: null, audioSrc: null },
    { id: 45, challengeId: 15, text: "green", correct: true, imageSrc: null, audioSrc: null },
  );

  // Phase 2 — Word banks for remaining lessons
  const wordBanks: Record<number, { words: string[]; questions: string[] }> = {
    // Spanish Unit 2
    6: { words: ["I eat", "you eat", "he eats"], questions: ["como", "comes", "come"] },
    7: { words: ["I ate", "you ate", "he ate"], questions: ["comí", "comiste", "comió"] },
    8: { words: ["What", "Where", "When"], questions: ["¿Qué?", "¿Dónde?", "¿Cuándo?"] },
    9: { words: ["big", "small", "pretty"], questions: ["grande", "pequeño", "bonito"] },
    10: { words: ["I will eat", "you will eat", "he will eat"], questions: ["comeré", "comerás", "comerá"] },
    // Japanese Unit 1
    11: { words: ["cat", "dog", "fish"], questions: ["neko", "inu", "sakana"] },
    12: { words: ["hello", "goodbye", "thank you"], questions: ["konnichiwa", "sayounara", "arigatou"] },
    13: { words: ["one", "two", "three"], questions: ["ichi", "ni", "san"] },
    14: { words: ["bird", "cow", "pig"], questions: ["tori", "ushi", "buta"] },
    15: { words: ["rice", "bread", "noodles"], questions: ["gohan", "pan", "ramen"] },
    // Japanese Unit 2
    16: { words: ["shop", "cafe", "supermarket"], questions: ["mise", "kafe", "suupaa"] },
    17: { words: ["right", "left", "straight"], questions: ["migi", "hidari", "massugu"] },
    18: { words: ["one o'clock", "two o'clock", "three o'clock"], questions: ["ichi-ji", "ni-ji", "san-ji"] },
    19: { words: ["sunny", "cloudy", "rainy"], questions: ["hare", "kumori", "ame"] },
    20: { words: ["mother", "father", "sibling"], questions: ["haha", "chichi", "kyoudai"] },
    // Italian Unit 1
    21: { words: ["the man", "the woman", "the child"], questions: ["l'uomo", "la donna", "il bambino"] },
    22: { words: ["hello", "goodbye", "thank you"], questions: ["ciao", "arrivederci", "grazie"] },
    23: { words: ["one", "two", "three"], questions: ["uno", "due", "tre"] },
    24: { words: ["red", "blue", "green"], questions: ["rosso", "blu", "verde"] },
    25: { words: ["cat", "dog", "bird"], questions: ["gatto", "cane", "uccello"] },
    // Italian Unit 2
    26: { words: ["pizza", "pasta", "bread"], questions: ["pizza", "pasta", "pane"] },
    27: { words: ["water", "wine", "coffee"], questions: ["acqua", "vino", "caffè"] },
    28: { words: ["the menu", "the waiter", "the bill"], questions: ["il menu", "il cameriere", "il conto"] },
    29: { words: ["street", "square", "church"], questions: ["strada", "piazza", "chiesa"] },
    30: { words: ["train", "bus", "subway"], questions: ["treno", "autobus", "metro"] },
    // French Unit 1
    31: { words: ["the man", "the woman", "the child"], questions: ["l'homme", "la femme", "l'enfant"] },
    32: { words: ["hello", "goodbye", "thank you"], questions: ["bonjour", "au revoir", "merci"] },
    33: { words: ["one", "two", "three"], questions: ["un", "deux", "trois"] },
    34: { words: ["red", "blue", "green"], questions: ["rouge", "bleu", "vert"] },
    35: { words: ["cat", "dog", "bird"], questions: ["chat", "chien", "oiseau"] },
    // French Unit 2
    36: { words: ["My name is", "What's your name?", "Nice to meet you"], questions: ["Je m'appelle", "Comment t'appelles-tu?", "Enchanté"] },
    37: { words: ["coffee", "croissant", "baguette"], questions: ["café", "croissant", "baguette"] },
    38: { words: ["to the right", "to the left", "straight ahead"], questions: ["à droite", "à gauche", "tout droit"] },
    39: { words: ["shop", "market", "store"], questions: ["magasin", "marché", "boutique"] },
    40: { words: ["hour", "minute", "second"], questions: ["heure", "minute", "seconde"] },
  };

  // Generate challenges 16-120 and options 46-360
  let optionId = 46;
  let challengeId = 16;

  for (let lessonId = 6; lessonId <= 40; lessonId++) {
    const bank = wordBanks[lessonId];
    if (!bank) continue;

    for (let i = 0; i < 3; i++) {
      challenges.push({
        id: challengeId,
        lessonId,
        type: ChallengeType.SELECT,
        question: bank.questions[i],
        order: i + 1,
      });

      const correctIndex = i;
      for (let j = 0; j < 3; j++) {
        challengeOptions.push({
          id: optionId,
          challengeId,
          text: bank.words[j],
          correct: j === correctIndex,
          imageSrc: null,
          audioSrc: null,
        });
        optionId++;
      }
      challengeId++;
    }
  }

  await prisma.challenge.createMany({ skipDuplicates: true, data: challenges });
  await prisma.challengeOption.createMany({ skipDuplicates: true, data: challengeOptions });

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
