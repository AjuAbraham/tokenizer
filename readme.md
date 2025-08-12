# Tokenizer App

This is a small web application that **encodes and decodes text into token IDs** using a predefined vocabulary.  
It allows you to:  
- Enter any text and convert it into a sequence of token IDs.  
- Decode token IDs back into human-readable text.  

## Project Structure
- **`index.html`** → The main HTML file containing the app’s UI.  
- **`app.js`** → The JavaScript file containing the logic for encoding and decoding text using the vocabulary.  

## How It Works
1. **Encoding** → Takes your input text and looks up each character in the vocabulary to find its token ID.  
2. **Decoding** → Takes a sequence of token IDs and converts them back into text.  

## How to Run=
1. Open `index.html` in your browser (using **Live Server** is recommended to avoid loading issues).  
2. Use the text box and buttons to encode/decode text.
