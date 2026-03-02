// const age = 20;
// let Myage = 99;
// console.log(age);
// console.log(Myage);
// age = 101;
// const myName = "Tomek";
// console.log("Moje imię to", myName);
// const czyPada = false;
// const czyLubieJS = true;
// console.log("Zmienna logiczna 1 (czyPada):", czyPada);
// console.log("Zmienna logiczna 2 (czyLubieJS):", czyLubieJS);
// console.log(myName === "Ania");
// const human1 = {
//     name: "Tomek",
//     age: 34
// };

// const human2 = {
//     name: "Bartek",
//     age: 35
// };
// console.log("Człowiek 1:", human1);
// console.log("Człowiek 2:", human2);
// console.log("Czy human1 === human2?", human1 === human2);
// const auto1 = { marka: "Tesla" };
// const auto2 = { marka: "Tesla" };
// const auto3 = auto1;
// console.log("1. Czy auto1 === auto2?", auto1 === auto2); 
// console.log("2. Czy auto1 === auto3?", auto1 === auto3); 
import { add } from './calculator.mjs';
const wynik = add(5, 10);
console.log("Wynik dodawania to:", wynik);