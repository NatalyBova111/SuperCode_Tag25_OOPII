import { Customer } from "./Customer";

const customer = new Customer();

customer.name = "Nataly Bova";
customer.email = "nataly@bova.de";
customer.address = "Straße 111";
customer.postalCode = "12345";
customer.city = "Düsseldorf";

console.log(customer.name);        // Nataly Bova
console.log(customer.email);       // nataly@bova.de
console.log(customer.address);     // Straße 111
console.log(customer.postalCode);  // 12345
console.log(customer.city);        // Düsseldorf

// Проверка ошибок
customer.name = "A".repeat(65);    // Ошибка: слишком длинное имя
customer.email = "mail.de";        // Ошибка: некорректный email
customer.postalCode = "123";       // Ошибка: некорректный postalCode
customer.postalCode = "123456";    // Ошибка: некорректный postalCode
customer.postalCode = "999999";    // Ошибка: некорректный postalCode
