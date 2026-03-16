console.log("hello, typescript");
var firstName;
var age;
var isStudent;
var nothing;
var nothing2;
var everything;
var unknown;
var obj = {};
var arr = [];
var userName = "giorgi";
userName = "zaza";
var user1 = {
    name: "mzia",
    lastName: "gabunia",
    age: 72,
    printFullName: function () {
        console.log(this.name + " " + this.lastName);
    },
};
user1.printFullName();
var user2 = {
    name: "zaza",
    lastName: "murusidze",
    printFullName: function () {
        console.log("I am ".concat(this.name, " ").concat(this.lastName));
    },
};
user2.printFullName();
var users = [];
users.push(user1);
users.push(user2);
console.log(users);
// functions
function sum(a, b) {
    return a + b;
}
console.log(sum(2, 5));
// რამოდენიმე ტიპი ერთდროულად
var id = "1234567";
id = 1234567;
var color1 = "rgb(202, 23, 12)";
var color2 = "rgb(234, 22, 222)";
var car2 = {
    model: "bmw",
    color: "rgb(111, 222, 0)",
    speed: 220,
    start: function () {
        console.log("car started");
    },
    stop: function () {
        console.log("car stopped");
    }
};
