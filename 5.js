let n = parseInt(prompt("Enter a positive integer:"));
let sum = 0;

for(let i=1; i<=n; i++){
    sum += i;
}

document.write(`<p>Sum of first ${n} natural numbers = ${sum}</p>`);
