// ---------- VERSIONE 1: if / else ----------
let v = 29;

if (v < 18) {
  console.log("insufficiente");
} else if (v < 21) {
  console.log("sufficiente");
} else if (v < 24) {
  console.log("buono");
} else if (v < 27) {
  console.log("distinto");
} else if (v < 30) {
  console.log("ottimo");
} else if (v === 30) {
  console.log("eccellente");
} else {
  console.log("voto non valido");
}


// ---------- VERSIONE 2: switch ----------
let voto = 29;

switch (true) {
  case voto < 18:
    console.log("insufficiente");
    break;
  case voto < 21:
    console.log("sufficiente");
    break;
  case voto < 24:
    console.log("buono");
    break;
  case voto < 27:
    console.log("distinto");
    break;
  case voto < 30:
    console.log("ottimo");
    break;
  case voto === 30:
    console.log("eccellente");
    break;
  default:
    console.log("voto non valido");
}