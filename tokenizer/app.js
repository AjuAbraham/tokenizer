
const vocab =  {
  " ": 32, "!": 33, '"': 34, "#": 35, "$": 36, "%": 37, "&": 38, "'": 39, "(": 40, ")": 41,
  "*": 42, "+": 43, ",": 44, "-": 45, ".": 46, "/": 47, "0": 48, "1": 49, "2": 50, "3": 51,
  "4": 52, "5": 53, "6": 54, "7": 55, "8": 56, "9": 57, ":": 58, ";": 59, "<": 60, "=": 61,
  ">": 62, "?": 63, "@": 64, "A": 65, "B": 66, "C": 67, "D": 68, "E": 69, "F": 70, "G": 71,
  "H": 72, "I": 73, "J": 74, "K": 75, "L": 76, "M": 77, "N": 78, "O": 79, "P": 80, "Q": 81,
  "R": 82, "S": 83, "T": 84, "U": 85, "V": 86, "W": 87, "X": 88, "Y": 89, "Z": 90, "[": 91,
  "\\": 92, "]": 93, "^": 94, "_": 95, "`": 96, "a": 97, "b": 98, "c": 99, "d": 100, "e": 101,
  "f": 102, "g": 103, "h": 104, "i": 105, "j": 106, "k": 107, "l": 108, "m": 109, "n": 110,
  "o": 111, "p": 112, "q": 113, "r": 114, "s": 115, "t": 116, "u": 117, "v": 118, "w": 119,
  "x": 120, "y": 121, "z": 122, "{": 123, "|": 124, "}": 125, "~": 126
};

// Reverse mapping for decoding
const reverseVocab = Object.fromEntries(
  Object.entries(vocab).map(([char, id]) => [id, char])
);

// Encode function
function encode(text) {
  if (!text) {
    document.getElementById('error').textContent = 'Please enter text to encode.';
    return [];
  }
  return [...text].map((ch) => vocab[ch] !== undefined ? vocab[ch] : 'Unknown');
}

// Decode function
function decode(ids) {
  if (!ids.length) {
    document.getElementById('error').textContent = 'Please enter numbers to decode.';
    return '';
  }
  return ids.map((id) => reverseVocab[id] || 'Unknown').join("");
}

// UI functions
function encodeText() {
  document.getElementById('error').textContent = '';
  const inputText = document.getElementById('encodeInput').value;
  const encoded = encode(inputText);
  document.getElementById('output').value = encoded.length ? encoded.join(', ') : '';
}

function decodeText() {
  document.getElementById('error').textContent = '';
  const inputText = document.getElementById('decodeInput').value;
  if (!inputText) {
    document.getElementById('output').value = 'Please enter numbers to decode.';
    return;
  }
  const ids = inputText.split(',').map((id) => parseInt(id.trim()));
  if (ids.some(isNaN)) {
    document.getElementById('output').value = 'Invalid input: Please enter comma-separated numbers.';
    document.getElementById('error').textContent = 'Ensure all inputs are valid numbers.';
    return;
  }
  const decoded = decode(ids);
  document.getElementById('output').value = decoded;
}
