let i;
let nombre;
let somme;

nombre = Number(prompt("Entrer une nombre"));
console.log(nombre);

for (i = 0; i <= nombre; i++) {
  console.log(i);
  somme = somme + i;
  console.log("somme temporaire", somme);
}
console.log("somme finale:", somme);

if (somme > 50) {
  console.log("good");
} else {
  console.log("bad");
}
