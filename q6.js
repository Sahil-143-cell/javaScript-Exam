function analyzeSentence() {
  const sentence = prompt("Enter a sentence:");

  if (sentence === null || sentence.length === 0) {
    console.log("Invalid input. Please enter a non-empty sentence.");
    return;
  }

  let charCountWithoutSpaces = 0;
  let vowelCount = 0;
  let consonantCount = 0;
  let spaceCount = 0;
  let reversedSentence = "";

  let currentWord = "";
  let longestWord = "";
  for (let i = 0; i < sentence.length; i++) {
    const ch = sentence[i];

    if (ch === " ") {
      spaceCount++;
      if (currentWord.length > longestWord.length) {
        longestWord = currentWord;
      }
      currentWord = "";
    } else {
      charCountWithoutSpaces++;
      currentWord = currentWord + ch;
      const isUpperAlphabet = ch >= "A" && ch <= "Z";
      const isLowerAlphabet = ch >= "a" && ch <= "z";

      if (isUpperAlphabet || isLowerAlphabet) {
        if (
          ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u" ||
          ch === "A" || ch === "E" || ch === "I" || ch === "O" || ch === "U"
        ) {
          vowelCount++;
        } else {
          consonantCount++;
        }
      }
    }
  }
  if (currentWord.length > longestWord.length) {
    longestWord = currentWord;
  }
  for (let i = sentence.length - 1; i >= 0; i--) {
    reversedSentence = reversedSentence + sentence[i];
  }
  console.log("Original sentence: " + sentence);
  console.log("1. Total characters (excluding spaces): " + charCountWithoutSpaces);
  console.log("2. Number of vowels: " + vowelCount);
  console.log("3. Number of consonants: " + consonantCount);
  console.log("4. Number of spaces: " + spaceCount);
  console.log("5. Reversed sentence: " + reversedSentence);
  console.log("6. Longest word: " + longestWord);
}
analyzeSentence();