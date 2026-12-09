let antallKebab = 0;
let antallBeef = 100;
let unsoldKebab = 0;
let moola = 0;
let kebabSells = 1;
let kebabPerSec = 0;

function kebabFunk() {
  antallKebab = antallKebab + 1;
  antallBeef = antallBeef - 1;
  document.getElementById("Kebabss").textContent = antallKebab;
  document.getElementById("pita").textContent = antallBeef;
  console.log;
}

/* kebabs skal aldri gå ned men unsold kebab skalnår det er tiljengelig, den skal også selles auto. Dette skal gi moola, moola blir brukt for å kjøpe beef og pita.
amount of moola teller hvor mye moola du har. kebab per sec teller hvor mange kebabs du får per sec. auto clicker kan kjøpes etter 1000 kebabs blir laget.*/

/*
let antallRore = 0;
let antallVaffel = 0;
let antallSelge = 0;
let antallPris = 0;
let antallSolgte = 0;
let randomTall = Math.random()* 70;

function lageRore() {
  antallRore = antallRore + 1;
  antallPris = antallPris - 5;
  console.log(antallRore);
  document.getElementById("antallRore").textContent = antallRore;
  document.getElementById("antallPris").textContent = antallPris;
}

function lageVaffel() {
  antallVaffel = antallVaffel + 1;
  antallRore = antallRore - 1;
  document.getElementById("antallVaffel").textContent = antallVaffel;
  document.getElementById("antallRore").textContent = antallRore;
}

function selgeVaffel() {
  antallVaffel = antallVaffel - 1;
  antallPris = antallPris + 10;
  document.getElementById("antallVaffel").textContent = antallVaffel;
  document.getElementById("antallPris").textContent = antallPris;
}
 */
