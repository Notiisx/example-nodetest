const fs = require('fs');

// read input from file
const data = fs.readFileSync('input.dat', 'utf8');

// split input into tokens
const tokens = data.trim().split(/\s+/);

// loop through tokens (or datasets)
for (let i = 0; i < tokens.length; i++) {
    const input = tokens[i]; // current input
    // put your lab logic here
    console.log(input); // example: just print input
}
