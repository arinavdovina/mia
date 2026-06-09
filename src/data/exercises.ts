// ──────────────────────────────────────────────
// EXERCISE DATA  — Comparatives & Superlatives
// Topic thread: Summer holidays / travel
// CEFR A2 | Grade 5 | Age ~11
// ──────────────────────────────────────────────

export const learningObjectives = [
  { bloom: "Remember / Understand", text: "…recognise and form comparative and superlative adjectives (regular + common irregular)." },
  { bloom: "Apply", text: "…use comparatives and superlatives in correct sentences about people, places, and things." },
  { bloom: "Evaluate / Create", text: "…compare real places or things and write my own original sentences using target structures." },
];

// ── Exercise 1 ── GUIDED DISCOVERY ─────────────────────────────────────────
export const ex1Text = `
Last summer, Maya went to two beach resorts with her family. 
Sunny Bay was <span class="highlight">smaller</span> than Palm Coast, but it was also <span class="highlight">quieter</span>. 
The hotel in Palm Coast was <span class="highlight">more comfortable</span> than the one in Sunny Bay.
However, Sunny Bay had <span class="highlight">the most beautiful</span> sunsets of all.
The sea in Palm Coast was <span class="highlight">cleaner</span> than in Sunny Bay.
Maya thinks Sunny Bay was <span class="highlight">the best</span> holiday she has ever had!
`;

export const ex1Questions = [
  { q: "Are the highlighted words adjectives?", a: "yes" },
  { q: "Do we use '-er / -est' for all the highlighted words?", a: "no" },
  { q: 'Does "the most beautiful" compare two things or more than two?', a: "more than two" },
];

export const ex1Underline: { word: string; type: "comparative" | "superlative" }[] = [
  { word: "smaller", type: "comparative" },
  { word: "quieter", type: "comparative" },
  { word: "more comfortable", type: "comparative" },
  { word: "the most beautiful", type: "superlative" },
  { word: "cleaner", type: "comparative" },
  { word: "the best", type: "superlative" },
];

// ── Exercise 2 ── COMPARATIVE / SUPERLATIVE TABLE ──────────────────────────
export const ex2Adjectives = [
  { base: "small",       comparative: "smaller",           superlative: "the smallest" },
  { base: "tall",        comparative: "taller",            superlative: "the tallest" },
  { base: "old",         comparative: "older",             superlative: "the oldest" },
  { base: "old-fashioned", comparative: "more old-fashioned", superlative: "the most old-fashioned" },
  { base: "messy",       comparative: "messier",           superlative: "the messiest" },
  { base: "light",       comparative: "lighter",           superlative: "the lightest" },
  { base: "clean",       comparative: "cleaner",           superlative: "the cleanest" },
  { base: "colourful",   comparative: "more colourful",    superlative: "the most colourful" },
  { base: "comfortable", comparative: "more comfortable",  superlative: "the most comfortable" },
  { base: "large",       comparative: "larger",            superlative: "the largest" },
  { base: "modern",      comparative: "more modern",       superlative: "the most modern" },
  { base: "bad",         comparative: "worse",             superlative: "the worst" },
  { base: "thin",        comparative: "thinner",           superlative: "the thinnest" },
  { base: "fat",         comparative: "fatter",            superlative: "the fattest" },
  { base: "good",        comparative: "better",            superlative: "the best" },
  { base: "beautiful",   comparative: "more beautiful",    superlative: "the most beautiful" },
];

// ── Exercise 3 ── TWO OPTIONS / SLASH ──────────────────────────────────────
export const ex3Items = [
  { sentence: "This beach is ___ than the one near our hotel.", options: ["more crowded", "crowdeder"], answer: "more crowded" },
  { sentence: "August is ___ month of the year.", options: ["the hottest", "the most hot"], answer: "the hottest" },
  { sentence: "Palm Coast is ___ than Sunny Bay.", options: ["more popular", "popularer"], answer: "more popular" },
  { sentence: "The sea here is ___ than at home.", options: ["cleaner", "more clean"], answer: "cleaner" },
  { sentence: "This is ___ view I have ever seen!", options: ["the most beautiful", "the beautifullest"], answer: "the most beautiful" },
  { sentence: "My suitcase is ___ than yours.", options: ["heavier", "more heavy"], answer: "heavier" },
  { sentence: "The new hotel is ___ than the old one.", options: ["more expensive", "expensiver"], answer: "more expensive" },
  { sentence: "July is ___ June in our city.", options: ["hotter than", "more hot than"], answer: "hotter than" },
];

// ── Exercise 4 ── GAPS WITH BRACKETS ───────────────────────────────────────
export const ex4Items = [
  { sentence: "In summer the nights are ___ (short) than in winter.", answer: "shorter" },
  { sentence: "My brother is ___ (young) than my sister.", answer: "younger" },
  { sentence: "This letter is ___ (long) than that one.", answer: "longer" },
  { sentence: "Olga is as ___ (pretty) as Kate.", answer: "pretty" },
  { sentence: "This is ___ (fast) train in the country.", answer: "the fastest" },
  { sentence: "This season of the year is ___ (good).", answer: "the best" },
  { sentence: "Their beach house is ___ (comfortable) than ours.", answer: "more comfortable" },
  { sentence: "The painting of this artist is ___ (colourful) of all.", answer: "the most colourful" },
];

// ── Exercise 5 ── FILL-IN-THE-GAP (word list) ──────────────────────────────
export const ex5WordList = ["the most popular", "warmer", "the cleanest", "quieter", "hotter", "more exciting", "the largest", "older"];
export const ex5Text = `Every summer, millions of tourists visit the Mediterranean coast. 
It is one of [1] destinations in the world. 
The sea is [2] than in the north of Europe — perfect for swimming! 
Some people say the beaches here are [3] they have ever seen.
Smaller villages are often [4] than the big tourist towns.
The weather in July is [5] than in June — sometimes over 35 degrees.
For families, a seaside holiday can be much [6] than staying in a city.
Greece is [7] of all Mediterranean countries.
Many of the local buildings are [8] than the ones back home.`;
export const ex5Answers = ["the most popular", "warmer", "the cleanest", "quieter", "hotter", "more exciting", "the largest", "older"];
// Note: answers mapped to gap positions 1-8

// ── Exercise 6 ── MULTIPLE-CHOICE CLOZE (ABCD) ─────────────────────────────
export const ex6Items = [
  {
    sentence: "The Amazon is ___ river in the world.",
    options: ["A. longer", "B. the longest", "C. most long", "D. longest"],
    answer: "B",
  },
  {
    sentence: "This summer was ___ last summer.",
    options: ["A. hotter than", "B. hottest than", "C. the hottest than", "D. more hot than"],
    answer: "A",
  },
  {
    sentence: "Is Mount Everest ___ mountain on Earth?",
    options: ["A. higher", "B. the most high", "C. the highest", "D. more high"],
    answer: "C",
  },
  {
    sentence: "A dolphin is ___ a shark.",
    options: ["A. more friendlier than", "B. friendlier than", "C. the friendliest than", "D. friendlier"],
    answer: "B",
  },
  {
    sentence: "This hotel room is ___ one I have ever stayed in.",
    options: ["A. bad", "B. the worse", "C. the worst", "D. worse"],
    answer: "C",
  },
  {
    sentence: "Summer holidays are ___ school days for most children.",
    options: ["A. the most exciting than", "B. most exciting than", "C. more exciting than", "D. more exciting"],
    answer: "C",
  },
  {
    sentence: "Tokyo is ___ than London.",
    options: ["A. the most crowded", "B. more crowded", "C. crowdeder", "D. most crowded"],
    answer: "B",
  },
  {
    sentence: "Sofia is ___ student in our class.",
    options: ["A. the most hard-working", "B. more hard-working", "C. hardest working", "D. most hardworking"],
    answer: "A",
  },
];

// ── Exercise 7 ── MATCHING HALVES ──────────────────────────────────────────
export const ex7ColA = [
  "Sunny Bay is smaller",
  "The Pacific Ocean is the largest",
  "Camping is more adventurous",
  "Mia is a better swimmer",
  "The nights in summer are shorter",
  "Paris is one of the most beautiful",
  "A cheetah is faster",
  "This map is easier to read",
];
export const ex7ColB = [
  "than in winter.",
  "cities in the world.",
  "than any other land animal.",
  "than Palm Coast.",
  "ocean in the world.",
  "than staying in a hotel.",
  "than the old one.",
  "than her brother.",
];
export const ex7Answers = [3, 4, 5, 7, 0, 1, 2, 6]; // index into ColB for each ColA item

// ── Exercise 8 ── REWRITE THE SENTENCE ─────────────────────────────────────
export const ex8Items = [
  { original: "No beach in our country is cleaner than Coral Cove.", hint: "Coral Cove is...", answer: "Coral Cove is the cleanest beach in our country." },
  { original: "My bag is lighter than yours.", hint: "Your bag is...", answer: "Your bag is heavier than mine." },
  { original: "No animal in Africa is bigger than the elephant.", hint: "The elephant is...", answer: "The elephant is the biggest animal in Africa." },
  { original: "This pizza is not as good as the one we had yesterday.", hint: "The pizza we had yesterday...", answer: "The pizza we had yesterday was better than this one." },
  { original: "July is hotter than June.", hint: "June is...", answer: "June is cooler than July." },
  { original: "No month is better for swimming than August.", hint: "August is...", answer: "August is the best month for swimming." },
  { original: "Sam is taller than Leo and Dan.", hint: "Leo and Dan...", answer: "Leo and Dan are shorter than Sam." },
  { original: "This is the most interesting book I have ever read.", hint: "I have never...", answer: "I have never read a more interesting book." },
];

// ── Exercise 9 ── ERROR CORRECTION ─────────────────────────────────────────
export const ex9Items = [
  { sentence: "London is more big than Manchester.", error: "more big", correction: "bigger" },
  { sentence: "This is the most hot day of the year.", error: "most hot", correction: "hottest" },
  { sentence: "My sister is more older than me.", error: "more older", correction: "older" },
  { sentence: "A whale is the most large animal in the ocean.", error: "most large", correction: "largest" },
  { sentence: "Is this hotel more cheap than that one?", error: "more cheap", correction: "cheaper" },
  { sentence: "Tom is gooder at swimming than Ali.", error: "gooder", correction: "better" },
  { sentence: "This bag is not as heavier as that one.", error: "heavier", correction: "heavy" },
  { sentence: "Summer is the most busy time for airports.", error: "most busy", correction: "busiest" },
];

// ── Exercise 10 ── ODD ONE OUT ──────────────────────────────────────────────
export const ex10Groups = [
  {
    words: ["hotter", "sunnier", "colder", "the hottest"],
    oddOne: "the hottest",
    reason: "'The hottest' is a superlative; the other three are comparatives.",
  },
  {
    words: ["beach", "ocean", "mountain", "river"],
    oddOne: "mountain",
    reason: "'Mountain' is not a body of water; the others all contain water.",
  },
  {
    words: ["better", "worse", "gooder", "bigger"],
    oddOne: "gooder",
    reason: "'Gooder' is not a real English word; the others are correct comparative forms.",
  },
  {
    words: ["more comfortable", "more modern", "more old", "more expensive"],
    oddOne: "more old",
    reason: "'More old' is incorrect; the comparative of 'old' is 'older'.",
  },
  {
    words: ["smallest", "largest", "deepest", "beautifulest"],
    oddOne: "beautifulest",
    reason: "'Beautifulest' does not exist; we say 'the most beautiful'.",
  },
  {
    words: ["tourist", "traveller", "holiday", "passport"],
    oddOne: "holiday",
    reason: "'Holiday' describes a period of time; the others are people or documents related to travel.",
  },
];

// ── Exercise 11 ── REPHRASE USING THE WORD GIVEN ───────────────────────────
export const ex11Items = [
  { sentence: "No city in our country is bigger than the capital.", word: "LARGEST", answer: "The capital is the largest city in our country." },
  { sentence: "Rome is more beautiful than Warsaw.", word: "AS", answer: "Warsaw is not as beautiful as Rome." },
  { sentence: "Alex is the worst player on the team.", word: "THAN", answer: "All other players play better than Alex. / Alex plays worse than all other players on the team." },
  { sentence: "This summer is hotter than last summer.", word: "AS", answer: "Last summer was not as hot as this summer." },
  { sentence: "Flying is faster than going by train.", word: "SLOWER", answer: "Going by train is slower than flying." },
  { sentence: "This is the most exciting film I have seen.", word: "NEVER", answer: "I have never seen a more exciting film." },
  { sentence: "The blue bag is lighter than the red one.", word: "HEAVIER", answer: "The red bag is heavier than the blue one." },
  { sentence: "Josh is younger than Lily.", word: "OLDER", answer: "Lily is older than Josh." },
];

// ── Exercise 12 ── READING TEXT + TASKS ────────────────────────────────────
export const readingText = {
  title: "The World's Most Amazing Summer Destinations",
  source: "Adapted from Kids Travel Monthly, Issue 34",
  body: [
    { line: 1,  text: "Every year, millions of families choose a summer holiday destination. But which" },
    { line: 2,  text: "places are the most popular? According to a recent survey, the top three are" },
    { line: 3,  text: "the Mediterranean coast, South-East Asia, and the Caribbean islands." },
    { line: 4,  text: "" },
    { line: 5,  text: "The Mediterranean is warmer than northern Europe, but it is not as hot as" },
    { line: 6,  text: "South-East Asia in August. The beaches in Croatia are some of the cleanest" },
    { line: 7,  text: "in Europe. Thailand has more visitors than any other South-East Asian country" },
    { line: 8,  text: "in July and August. It is also one of the cheapest destinations for families." },
    { line: 9,  text: "" },
    { line: 10, text: "The Caribbean islands are the most expensive of the three regions, but many" },
    { line: 11, text: "travellers say they offer the most beautiful scenery. The water is clearer than" },
    { line: 12, text: "in any Mediterranean sea, and the sand is whiter." },
    { line: 13, text: "" },
    { line: 14, text: "For adventurous families, camping is a better option than staying in a hotel." },
    { line: 15, text: "It is cheaper, and children often say it is the most exciting way to spend a" },
    { line: 16, text: "holiday. However, good campsites are harder to find than hotel rooms." },
    { line: 17, text: "" },
    { line: 18, text: "Whatever you choose, the most important thing is to enjoy every moment with" },
    { line: 19, text: "your family. After all, the best holidays are the ones you remember forever!" },
  ],
};

export const ex12TrueFalse = [
  { statement: "The Mediterranean is the most popular destination according to the survey.", answer: "Not Given", lineHint: "2-3" },
  { statement: "The Mediterranean is warmer than northern Europe.", answer: "True", lineHint: "5" },
  { statement: "The beaches in Croatia are the cleanest in the world.", answer: "False", lineHint: "6" },
  { statement: "Thailand receives more visitors than any other South-East Asian country in summer.", answer: "True", lineHint: "7-8" },
  { statement: "The Caribbean is the cheapest of the three regions.", answer: "False", lineHint: "10" },
  { statement: "The water in the Caribbean is clearer than in the Mediterranean.", answer: "True", lineHint: "11-12" },
  { statement: "Camping is more expensive than staying in a hotel.", answer: "False", lineHint: "15" },
  { statement: "Good campsites are easy to find.", answer: "False", lineHint: "16" },
];

export const ex12VocabContext = [
  { word: "survey", options: ["a holiday trip", "a set of questions to collect opinions", "a beach resort", "a travel magazine"], answer: "a set of questions to collect opinions", line: 2 },
  { word: "scenery", options: ["hotel rooms", "tourist surveys", "natural views and landscapes", "travel prices"], answer: "natural views and landscapes", line: 11 },
  { word: "adventurous", options: ["lazy and quiet", "willing to try exciting new things", "expensive and formal", "popular with families"], answer: "willing to try exciting new things", line: 14 },
  { word: "destination", options: ["the place you travel to", "a type of transport", "a summer season", "a travel document"], answer: "the place you travel to", line: 1 },
];

// ── Dialogue ────────────────────────────────────────────────────────────────
export const dialogue = [
  { speaker: "Leo", text: "Hey, Mia! Have you decided where you're going this summer?" },
  { speaker: "Mia", text: "Not yet! My mum wants to go to the seaside, but my dad says the mountains are more exciting." },
  { speaker: "Leo", text: "What do you think is better — the sea or the mountains?" },
  { speaker: "Mia", text: "Hmm. The sea is warmer and more relaxing, but the mountains are more beautiful, I think." },
  { speaker: "Leo", text: "We went to Sunny Bay last year. It was the most amazing place I've ever visited!" },
  { speaker: "Mia", text: "Really? Is it bigger than Palm Coast?" },
  { speaker: "Leo", text: "No, it's smaller, but the beach is much cleaner. And the sunsets are the most spectacular." },
  { speaker: "Mia", text: "That sounds wonderful! Is it more expensive than Palm Coast?" },
  { speaker: "Leo", text: "Actually, it's a bit cheaper. The hotels are older, but they're very comfortable." },
  { speaker: "Mia", text: "The older ones are often cosier, aren't they?" },
  { speaker: "Leo", text: "Exactly! And the food is better than in the big tourist towns, in my opinion." },
  { speaker: "Mia", text: "OK, I'll tell my parents! Maybe Sunny Bay is the best choice for us this year." },
];
