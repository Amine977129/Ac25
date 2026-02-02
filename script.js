let clicksEsquerra = 0;
let clicksDreta = 0;
let passesRatoli = 0;
let tecles = 0;
let teclesG = 0;
let comptadorLlista = 0;

const imatge = document.getElementById("imatge");

const vermell = document.getElementById("vermell");
const blau = document.getElementById("blau");
const verd = document.getElementById("verd");
const taronja = document.getElementById("taronja");
const groc = document.getElementById("groc");
const lila = document.getElementById("lila");

// Click esquerra
imatge.addEventListener("click", () => {
    clicksEsquerra++;
    vermell.textContent = clicksEsquerra;
});

// Click dret
imatge.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    clicksDreta++;
    blau.textContent = clicksDreta;
});

// Passar el ratolí
imatge.addEventListener("mouseover", () => {
    passesRatoli++;
    verd.textContent = passesRatoli;
});

// Teclat
document.addEventListener("keydown", (e) => {
    tecles++;
    taronja.textContent = tecles;
    groc.textContent = e.key;

    if (e.key.toLowerCase() === "g") {
        teclesG++;
        lila.textContent = teclesG;
    }
});

// TASCA 2
const boto = document.getElementById("crear");
const llista = document.getElementById("llista");

boto.addEventListener("click", () => {
    comptadorLlista++;

    const li = document.createElement("li");
    li.textContent = `Aquest és l’element ${comptadorLlista} de la llista`;
    li.className = "element";
    li.id = `element${comptadorLlista}`;

    llista.appendChild(li);
});
