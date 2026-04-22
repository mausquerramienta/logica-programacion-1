// Ask for three numbers to the user and cast them into an Number data type
let num1 = Number(prompt("Ingresa el primer número: "));
let num2 = Number(prompt("Ingresa el segundo número: "));
let num3 = Number(prompt("Ingresa el tercer número: "));

// Save them in an array 
let numbers = [num1, num2, num3];

// Check if the numbers are the same
if (num1 === num2 && num2 === num3) {
    console.log(`${num1}, ${num2} y ${num3} son el mismo número.`);
}

// Sorting the array
// According to documentation, there are many ways to get the array sorted
// I choose to use a Compare function:
function compare(a, b) {
    return a- b
}

console.log(numbers.sort(compare));

// And now the function to reverse it:
function compare_reverse(a, b) {
    return b - a
}

console.log(numbers.sort(compare_reverse));

// Finalle, max, min and middle values
console.log(`Max: ${numbers[0]}`);
console.log(`Min: ${numbers[2]}`);
console.log(`Middle: ${numbers[1]}`);
