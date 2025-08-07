import Animal from "./classes/Animal";
import Person from "./classes/Person";
import { Gender } from "./classes/Gender";


// Animal example
const dog = new Animal("Dog", 5, "Brown");
console.log(dog.species); // "Dog"
dog.age = 6;
console.log(dog.age); // 6

// Person example
const person = new Person("Anna", new Date(1990, 5, 24), Gender.Female);
console.log(`Name: ${person.name}, Birthday: ${person.birthday.toDateString()}, Gender: ${person.gender}`);
person.name = "Maria";
person.gender = Gender.Other;
console.log(`Updated: Name: ${person.name}, Gender: ${person.gender}`);
