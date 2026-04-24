// A program that will prompt the user for string input then prompt for a number. The program will then output the character from the inputted string at the index of the number entered.

const readline = require('readline-sync'); // Initialize readline sync into a variable.

console.log("Please enter a word, phrase, or sentence.")
let string = readline.question("Input: "); // Prompt user for string.
console.log(" "); // To look nice.

console.log("Please enter a number. I will print out the letter at that number's index location.");
console.log("Note: If you enter a decimal, the program will only accept the integer value and ignore anything after the decimal point.");
let indexCheck = readline.questionInt("Input: "); // Prompt user for number.
console.log(" ");// To look nice.

indexCheck = parseInt(indexCheck); // Converts any entered decimal to an integer.

while (indexCheck < 0){ // Loop to reprompt user is entered number is too low. Will continue to reprompt until entered number is equal to or greater than index 0.
    console.log("The number you entered is too low. Please enter a valid number.");
    indexCheck = readline.questionInt("Input: "); // Prompts user to enter a number higher than their original entered number.
    console.log(" "); // To look nice.
}

while (indexCheck > (string.length - 1)){ // Loop to reprompt user if entered number is larger than the last index of the entered string. (Since indexes start at 0 and .length starts at 1 I subtract 1 from the length.)
    console.log("The number you entered is larger than the word, phrase, or sentence you entered. Please enter a new number.");
    indexCheck = readline.questionInt("Input: "); // Prompts user to enter a number lower than their original number.
    console.log(" ");
}

if (string[indexCheck] === " "){ // If statement that outputs "(space)" if the character at their index number is a blank space. For clarity.
    let space = "(space)"; // adds a new variable to hold "(space)".
    console.log("The character at index " + indexCheck + " is '" + space + "'.");
}

else { // Outputs any other characaters normally.
    console.log("The character at index " + indexCheck + " is '" + string[indexCheck] + "'.");
}