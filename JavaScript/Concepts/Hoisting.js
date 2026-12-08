// Hoisting - Hoisting is JavaScript's behavior of processing variable and function declarations before executing the code.

const printName = (name) => console.log(`hey ${name}`);
printName("harry");

var age = 25;
console.log(age);

let name = "kiran";
console.log(name);

function add(age) {
  console.log(`Yor age is ${age}`);
}

add(34);
