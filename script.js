// let i JavaScript brukes til å lage en variabel som lagrer informasjon, og som du kan endre senere i koden.
let antallKebab = 0;
let antallBeef = 100;
let unsoldKebab = 0;
let moola = 0;
let pris = 100;
let pris2 = 50;
let kebabSells = 2;
let kebabPerSec = 1;
let gang = 2;
let beefCost = 5;

//function i JavaScript brukes til å lage en funksjon som utfører en bestemt oppgave når den blir kalt.
function kebabFunk() {
  if (antallBeef > 0) {
    antallKebab = antallKebab + 1;
    antallBeef = antallBeef - 1;
    unsoldKebab = +1;

    updateStats();
  }
}

function buyBeef() {
  if (moola >= beefCost) {
    moola = moola - beefCost;
    antallBeef = antallBeef + 10;

    updateStats();
  }
}

/* The code starts by creating a function called vent, which makes the game wait for a certain amount of time.
The sellKebab() function automatically sells kebabs as long as you have unsold kebabs.
Every time one is sold, it removes one kebab and adds money to your balance.
It repeats this every 100 milliseconds and updates the stats on the website.
The KjopAuto() function lets the player buy an auto clicker if they have enough money.
It takes the money from their balance, increases the price of the next upgrade by 75 and starts the Auto() function.
The Auto() function produces kebabs automatically by running kebabFunk() once every second.
Both sellKebab() and Auto() use while (true), which means they keep repeating forever. */
const vent = (ms) => new Promise((r) => setTimeout(r, ms));

async function sellKebab() {
  while (true) {
    if (unsoldKebab > 0) {
      unsoldKebab = unsoldKebab - 1;
      moola = moola + kebabSells;
    }
    updateStats();
    await vent(100);
  }
}
sellKebab();

function KjopAuto() {
  if (moola >= pris) {
    moola -= pris;
    pris += 75;
    updateStats();
    Auto();
  }
}

// dette er auto clicker en
async function Auto() {
  while (true) {
    kebabFunk();
    await vent(1000);
  }
}

function updateStats() {
  document.getElementById("Kebabss").textContent = antallKebab;
  document.getElementById("pita").textContent = antallBeef;
  document.getElementById("moola").textContent = moola;
  document.getElementById("kebabSells").textContent = kebabSells;
  document.getElementById("unsoldKebab").textContent = unsoldKebab;
  document.getElementById("kebabPerSec").textContent = kebabPerSec;
  document.getElementById("pris1").textContent = pris;
}
