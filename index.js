console.log(window);
console.log(document);
console.log(document.head);
console.log(document.body);

let body = document.body;

document.body.style.backgroundColor = "red";

let p = document.createElement("P")

p.textContent ="P"
p.style.color ="white"

body.append(p);