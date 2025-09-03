// This is just a normal function
function sayHi() {
  console.log("Hi there!");
}

// This one takes ANOTHER function as input
function greet(callback) {
  callback(); // <- run whatever function we got
}

// Pass sayHi INTO greet
greet(sayHi); // Output: Hi there!

console.log("Hello from Node.js!");

