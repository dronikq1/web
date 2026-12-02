function spinWords(str) {
  const words = str.split(' ');
  const result = [];

  for (let i = 0; i < words.length; i++) {
    const word = words[i];

    if (word.length >= 5) {
      let reversed = '';
      for (let j = word.length - 1; j >= 0; j--) {
        reversed = reversed + word[j];
      }
      result.push(reversed);
    } else {
      result.push(word);
    }
  }

  return result.join(' ');
}

console.log(spinWords("Привет от Legacy")); // тевирП от ycageL
console.log(spinWords("This is a test"));   // This is a test