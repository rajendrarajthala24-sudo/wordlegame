export const WORDS = [
  "apple", "brave", "chair", "dance", "eagle", "flame", "grape", "house",
  "ivory", "jolly", "knife", "lemon", "mango", "night", "ocean", "piano",
  "queen", "river", "stone", "tiger", "uncle", "vivid", "water", "young",
  "zebra", "beach", "cloud", "dream", "earth", "field", "giant", "heart",
  "light", "money", "north", "olive", "plant", "quiet", "robot", "smile",
  "train", "unity", "voice", "world", "bread", "candy", "daisy", "ember",
  "frost", "ghost", "honey", "image", "joker", "karma", "lucky", "magic",
  "novel", "orbit", "pearl", "quest", "radio", "sugar", "tower", "urban",
  "video", "wheel", "yacht", "pride", "storm", "brick", "crown", "swift",
];

export const pickWord = () => WORDS[Math.floor(Math.random() * WORDS.length)];