// local
const secret = 'SUPER SECRET'
// share
const john = 'john'
const peter = 'peter'

module.exports = { john, peter };
console.log(module);

//So whenever you want other files to use a function or variable, you must put it in module.exports (CJS) or export (ES6).
