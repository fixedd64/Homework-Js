// Імя
let name = "World";

// Вік
let age = 25;

// Адреса
let address = "123 Main St";

// Наявність телефону
let hasPhone = true;

// Наявність автомобіля
let hasCar = false;

// Адреса об'єкта
let person = {
    name: "Богдан",
    age: 18,            
    car: null,          
    address: {          
    city: "Київ",     
    country: "Україна" 
    }
};

console.log(person);
console.log(person.name);
console.log(person.age);
console.log(person.car);
console.log(person.address.city);
console.log(person.address.country);

// Створення об'єкта користувача з різними типами даних
let user = {
  name: "Богдан",          
  age: 18,                 
  email: "bohdan@gmail.com", 
  isStudent: true,         
  phone: null,            
  address: {               
    city: "Львів",
    country: "Україна"
    }
};

// Виведення кожної властивості окремо
console.log(user.name);
console.log(user.age);
console.log(user.email);
console.log(user.isStudent);
console.log(user.phone);
console.log(user.address.city);
console.log(user.address.country);