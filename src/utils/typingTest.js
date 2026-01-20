// Typing test calculation utilities

export const calculateWPM = (characters, timeInMinutes) => {
  if (timeInMinutes === 0) return 0;
  const words = characters / 5; // Average word length is 5 characters
  return Math.round(words / timeInMinutes);
};

export const calculateAccuracy = (totalChars, mistakes) => {
  if (totalChars === 0) return 100;
  const accuracy = ((totalChars - mistakes) / totalChars) * 100;
  return Math.round(accuracy * 100) / 100;
};

export const getCharacterStatus = (index, currentIndex, typedText, originalText) => {
  if (index < currentIndex) {
    // Already typed character
    if (typedText[index] === originalText[index]) {
      return 'correct';
    } else {
      return 'incorrect';
    }
  } else if (index === currentIndex) {
    return 'current';
  } else {
    return 'pending';
  }
};

export const parseTextFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      resolve(e.target.result);
    };
    reader.onerror = (e) => {
      reject(e);
    };
    reader.readAsText(file);
  });
};


