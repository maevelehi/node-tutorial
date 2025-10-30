// CommonJS, every file is module (by default)
// Modules - Encapsulated Code (only share minimum)

const names = require("./04-names.js");
const sayHi = require('./05-utils')
const data = require('./06-alternative-flavor')
require('./07-mind-grenade')
sayHi('susan')
sayHi(names.john)
sayHi(names.peter)

// const john = "john";
// const peter = "peter";

// //same as "" + variable or '' + variable
// const sayHi = (name) => {
//     console.log(`Hello there ${name}`); //way to include variable to print out
// }

// sayHi(john);
// sayHi(peter);
// sayHi("susan");
