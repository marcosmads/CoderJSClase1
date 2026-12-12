let nombre = "";
let apellido = "";
let nombreUsuario = prompt("Hola, como te llamas?");
let apellidoUsuario = prompt("Como es tu apellido?");
let nacimiento = Number(prompt("En que año naciste?"));
let resultado = 2026 - nacimiento;
console.log(nombreUsuario);
console.log(apellidoUsuario);
console.log(nacimiento);
console.log(resultado);
alert("Actualmente tienes " + resultado + " años." )