console.log("hello, typescript");

let firstName: string;
let age: number;
let isStudent: boolean;
let nothing: undefined;
let nothing2: null;
let everything: any;
let unknown: unknown;

const obj: object = {};
const arr: number[] = [];

let userName: string = "giorgi";

userName = "zaza";

// interface to describe object beforehand
interface User {
  name: string;
  lastName: string;
  age?: number; // optional
  printFullName(): void;
}

const user1: User = {
  name: "mzia",
  lastName: "gabunia",
  age: 72,
  printFullName: function () {
    console.log(this.name + " " + this.lastName);
  },
};

user1.printFullName();

const user2: User = {
  name: "zaza",
  lastName: "murusidze",
  printFullName: function () {
    console.log(`I am ${this.name} ${this.lastName}`);
  },
};

user2.printFullName();

interface Car1 {
  brand: string;
  release: number;
}

const users: User[] = [];

users.push(user1);
users.push(user2);
console.log(users);

// functions

function sum(a: number, b: number): number {
  return a + b;
}

console.log(sum(2, 5));

// რამოდენიმე ტიპი ერთდროულად

let id: string | number = "1234567";

id = 1234567;

// type creation
type RgbColor = `rgb(${string}, ${string}, ${string})`;

let color1: RgbColor = "rgb(202, 23, 12)";
let color2: RgbColor = `rgb(234, 22, 222)`;

type Car = {
  model: string;
  color: RgbColor;
  speed: number;
  year?: number;
  start(): void;
  stop(): void;
};

const car2: Car = {
    model: "bmw",
    color: "rgb(111, 222, 0)",
    speed: 220,
    start: function(){
        console.log("car started")
    },
    stop: function () {
        console.log("car stopped")
    } 
}
