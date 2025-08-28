let people = [
    { name: "Tom", age: 16},
    { name: "Jerry", age: 18},
    { name: "Spike", age: 22},
];

let legalAgePeople = people.filter(person => person.age >= 18);

console.log(legalAgePeople);