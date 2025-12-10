let celsius = parseFloat(prompt("Enter temperature in Celsius:"));
let fahrenheit = (celsius * 9/5) + 32;
let kelvin = celsius + 273.15;
document.write(`<p>${celsius}°C = ${fahrenheit.toFixed(2)}°F = ${kelvin.toFixed(2)}K</p>`);
