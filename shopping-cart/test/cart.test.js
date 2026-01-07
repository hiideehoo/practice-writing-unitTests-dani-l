let trial = require('../cart.js');

let cart = [];

describe("Cart should..", function() {
    test("have two apples", function() {
        expect(trial.addItem("apple", 2)).toStrictEqual(["apple", "apple"])
    })

    test("not have negative one bananas", function() {
        expect(trial.addItem("banana", -1)).toStrictEqual("Invalid item or quantity.")
    })
})

// console.log(trial.addItem("apple", 2));
// console.log(trial.addItem("banana", -1));
// console.log(trial.addItem("orange", 0));

// console.log(trial.removeItem("apple"));
// console.log(trial.removeItem("banana"));
// console.log(trial.removeItem("apple"));

// console.log(cart.length);
// console.log(trial.getTotalItems());
// trial.addItem("toothpicks", 640526087656805867739693);
// console.log(trial.getTotalItems());