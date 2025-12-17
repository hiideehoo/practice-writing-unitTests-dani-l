let trial = require('../cart.js');

let cart = [];

console.log(trial.addItem("apple", 2));
console.log(trial.addItem("banana", -1));
console.log(trial.addItem("orange", 0));

console.log(trial.removeItem("apple"));
console.log(trial.removeItem("banana"));
console.log(trial.removeItem("apple"));

console.log(cart.length);
console.log(trial.getTotalItems());
trial.addItem("toothpicks", 640526087656805867739693);
console.log(trial.getTotalItems());