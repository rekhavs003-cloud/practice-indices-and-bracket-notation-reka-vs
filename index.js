let library = [
  ["Harry Potter", "Inception", "Titanic"],
  ["Avengers", "Frozen", "Interstellar"],
  ["Lion King", "Joker", "Moana"]
];

// Task 2
console.log(library[0][0]);
console.log(library[0][1]);
console.log(library[0][2]);

console.log(library[1][0]);
console.log(library[1][1]);
console.log(library[1][2]);

console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);

// Task 3
let row = 1;
let item = 2;
console.log(library[row][item]);

// Task 4
for (let i = 0; i < library[1].length; i++) {
  console.log(library[1][i]);
}