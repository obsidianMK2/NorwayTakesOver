let antallKebab = 0;
let antallBeef = 100;
let unsoldKebab = 0;
let moola = 0;
let pris = 500;
let pris2 =50
let kebabSells = 1;
let kebabPerSec = 1;
let gang =2
let beefCost = 5;

function kebabFunk() {
  if (antallBeef > 0) {
    antallKebab = antallKebab + 1;
    antallBeef = antallBeef - 1;
    unsoldKebab = +1;

    updateStats();
  }
}
function Add( ){
    if (moola >= pris2){

    
    kebabSells *= gang
    }
}

function buyBeef() {
  if (moola >= beefCost) {
    moola = moola - beefCost;
    antallBeef = antallBeef + 10;

    updateStats();
  }
}

// auto seller med litt avansert js, fr
const vent = (ms) => new Promise((r) => setTimeout(r, ms));

async function sellKebab() {
  while (true) {
    if (unsoldKebab > 0) {
      unsoldKebab = unsoldKebab - 1;
      moola = moola + kebabSells;
    }
    updateStats();
    await vent(200);
  }
}
sellKebab();

function KjopAuto() {
  if (moola >= pris) {
    moola -= pris;
    pris *= 1.4;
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
