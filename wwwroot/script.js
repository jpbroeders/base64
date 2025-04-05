const rawText = document.getElementById('rawText');
const convertedText = document.getElementById('convertedText');
const clearButton = document.getElementById('clearButton');
const encodeButton = document.getElementById('encodeButton');
const decodeButton = document.getElementById('decodeButton');
const copyButton = document.getElementById('copyButton');

// Clear both the input and output fields
clearButton.addEventListener('click', () => {
    rawText.value = '';
    convertedText.textContent = '';
});

// Convert the input string to Base64 and display the result
encodeButton.addEventListener('click', () => {
    try {
        const text = rawText.value;
        const encoded = encodeToBase64(text);
        convertedText.textContent = encoded;
    } catch (e) {
        convertedText.textContent = 'Error encoding: ' + e.message;
    }
});

// Convert a Base64 string back to a plain string and display the result
decodeButton.addEventListener('click', () => {
    try {
        const text = rawText.value;
        const decoded = decodeFromBase64(text);
        convertedText.textContent = decoded;
    } catch (e) {
        convertedText.textContent = 'Error decoding: ' + e.message;
    }
});

// Copy the converted text to the clipboard
copyButton.addEventListener('click', () => {
    navigator.clipboard.writeText(convertedText.textContent)
        .then(() => alert('Text copied to clipboard!'))
        .catch(err => alert('Failed to copy text: ' + err));
});

/**
 * Encodes a Unicode string to Base64.
 * Uses encodeURIComponent and unescape to handle Unicode characters.
 *
 * @param {string} str - The input string to encode.
 * @returns {string} The Base64 encoded string.
 */
function encodeToBase64(str) {
    return btoa(unescape(encodeURIComponent(str)));
}

/**
 * Decodes a Base64 string to a Unicode string.
 * Uses decodeURIComponent and escape to handle Unicode characters.
 *
 * @param {string} str - The Base64 encoded string.
 * @returns {string} The decoded plain string.
 */
function decodeFromBase64(str) {
    return decodeURIComponent(escape(atob(str)));
}
