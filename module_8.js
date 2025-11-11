// module_8.js


// Задание 8.7.1

function printInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
}

const person = {
    name: "Иван",
    age: 25
};

printInfo.call(person);



// Задание 8.7.2

function calculate(a, b, operator) {
    switch (operator) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return a / b;
        default:
            return "Неизвестная операция";
    }
}

const context = {
    a: 2,
    b: 3,
    operator: "+"
};

const result = calculate.apply(context, [2, 3, "+"]);
console.log("Результат вычисления:", result);



// Задание 8.7.3

const users = [
    { name: "Анна", age: 20 },
    { name: "Петр", age: 17 },
    { name: "Мария", age: 25 },
    { name: "Иван", age: 16 },
    { name: "Ольга", age: 30 }
];


const adults = users.filter(user => user.age >= 18);
console.log("Пользователи старше 18 лет:", adults);

// Массив только с именами пользователей
const names = users.map(user => user.name);
console.log("Имена всех пользователей:", names);



// Задание 8.7.4

function setFullName(fullName) {
    this.fullName = fullName;
}

const setPersonFullName = setFullName.bind(person);
setPersonFullName("John Smith");

console.log("Объект person после установки fullName:", person);
console.log("fullName:", person.fullName);


// Задание 8.7.5
function getUniqueSortedNumbers(numbers) {
    return [...new Set(numbers)].sort((a, b) => a - b);
}

const numbers = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5];
const uniqueSorted = getUniqueSortedNumbers(numbers);
console.log("Исходный массив:", numbers);
console.log("Уникальные отсортированные числа:", uniqueSorted);

