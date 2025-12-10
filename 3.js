let a = parseFloat(prompt("Enter side a:"));
let b = parseFloat(prompt("Enter side b:"));
let c = parseFloat(prompt("Enter side c:"));
let type;

if(a === b && b === c){
    type = "Equilateral";
} else if(a === b || b === c || a === c){
    type = "Isosceles";
} else {
    type = "Scalene";
}
document.write(`<p>Triangle type: ${type}</p>`);
