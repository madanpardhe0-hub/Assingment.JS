let n = parseInt(prompt("Enter a positive integer:"));
document.write("<table border='1' cellspacing='0' cellpadding='5'>");

for(let i=1; i<=n; i++){
    document.write("<tr>");
    for(let j=1; j<=n; j++){
        document.write(`<td>${i*j}</td>`);
    }
    document.write("</tr>");
}

document.write("</table>");
