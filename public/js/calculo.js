// public/js/calculo.js

const electronegatividades = {
    1: { simbolo: "H", nombre: "Hidrógeno", en: 2.20, valencia: 1 },
    2: { simbolo: "He", nombre: "Helio", en: 0.00, valencia: 0 },
    3: { simbolo: "Li", nombre: "Litio", en: 0.98, valencia: 1 },
    4: { simbolo: "Be", nombre: "Berilio", en: 1.57, valencia: 2 },
    5: { simbolo: "B", nombre: "Boro", en: 2.04, valencia: 3 },
    6: { simbolo: "C", nombre: "Carbono", en: 2.55, valencia: 4 },
    7: { simbolo: "N", nombre: "Nitrógeno", en: 3.04, valencia: 3 },
    8: { simbolo: "O", nombre: "Oxígeno", en: 3.44, valencia: 2 },
    9: { simbolo: "F", nombre: "Flúor", en: 3.98, valencia: 1 },
    10: { simbolo: "Ne", nombre: "Neón", en: 0.00, valencia: 0 },
    11: { simbolo: "Na", nombre: "Sodio", en: 0.93, valencia: 1 },
    12: { simbolo: "Mg", nombre: "Magnesio", en: 1.31, valencia: 2 },
    13: { simbolo: "Al", nombre: "Aluminio", en: 1.61, valencia: 3 },
    14: { simbolo: "Si", nombre: "Silicio", en: 1.90, valencia: 4 },
    15: { simbolo: "P", nombre: "Fósforo", en: 2.19, valencia: 3 },
    16: { simbolo: "S", nombre: "Azufre", en: 2.58, valencia: 2 },
    17: { simbolo: "Cl", nombre: "Cloro", en: 3.16, valencia: 1 },
    18: { simbolo: "Ar", nombre: "Argón", en: 0.00, valencia: 0 },
    19: { simbolo: "K", nombre: "Potasio", en: 0.82, valencia: 1 },
    20: { simbolo: "Ca", nombre: "Calcio", en: 1.00, valencia: 2 },
    21: { simbolo: "Sc", nombre: "Escandio", en: 1.36, valencia: 3 },
    22: { simbolo: "Ti", nombre: "Titanio", en: 1.54, valencia: 4 },
    23: { simbolo: "V", nombre: "Vanadio", en: 1.63, valencia: 5 },
    24: { simbolo: "Cr", nombre: "Cromo", en: 1.66, valencia: 6 },
    25: { simbolo: "Mn", nombre: "Manganeso", en: 1.55, valencia: 7 },
    26: { simbolo: "Fe", nombre: "Hierro", en: 1.83, valencia: 3 },
    27: { simbolo: "Co", nombre: "Cobalto", en: 1.88, valencia: 3 },
    28: { simbolo: "Ni", nombre: "Níquel", en: 1.91, valencia: 2 },
    29: { simbolo: "Cu", nombre: "Cobre", en: 1.90, valencia: 2 },
    30: { simbolo: "Zn", nombre: "Zinc", en: 1.65, valencia: 2 },
    31: { simbolo: "Ga", nombre: "Galio", en: 1.81, valencia: 3 },
    32: { simbolo: "Ge", nombre: "Germanio", en: 2.01, valencia: 4 },
    33: { simbolo: "As", nombre: "Arsénico", en: 2.18, valencia: 3 },
    34: { simbolo: "Se", nombre: "Selenio", en: 2.55, valencia: 2 },
    35: { simbolo: "Br", nombre: "Bromo", en: 2.96, valencia: 1 },
    36: { simbolo: "Kr", nombre: "Kriptón", en: 3.00, valencia: 0 },
    37: { simbolo: "Rb", nombre: "Rubidio", en: 0.82, valencia: 1 },
    38: { simbolo: "Sr", nombre: "Estroncio", en: 0.95, valencia: 2 },
    39: { simbolo: "Y", nombre: "Ytrio", en: 1.22, valencia: 3 },
    40: { simbolo: "Zr", nombre: "Zirconio", en: 1.33, valencia: 4 },
    41: { simbolo: "Nb", nombre: "Niobio", en: 1.6, valencia: 5 },
    42: { simbolo: "Mo", nombre: "Molibdeno", en: 2.16, valencia: 6 },
    43: { simbolo: "Tc", nombre: "Tecnecio", en: 1.9, valencia: 7 },
    44: { simbolo: "Ru", nombre: "Rutenio", en: 2.2, valencia: 8 },
    45: { simbolo: "Rh", nombre: "Rodio", en: 2.28, valencia: 3 },
    46: { simbolo: "Pd", nombre: "Paladio", en: 2.20, valencia: 2 },
    47: { simbolo: "Ag", nombre: "Plata", en: 1.93, valencia: 1 },
    48: { simbolo: "Cd", nombre: "Cadmio", en: 1.69, valencia: 2 },
    49: { simbolo: "In", nombre: "Indio", en: 1.78, valencia: 3 },
    50: { simbolo: "Sn", nombre: "Estaño", en: 1.96, valencia: 4 },
    51: { simbolo: "Sb", nombre: "Antimonio", en: 2.05, valencia: 5 },
    52: { simbolo: "Te", nombre: "Telurio", en: 2.1, valencia: 6 },
    53: { simbolo: "I", nombre: "Yodo", en: 2.66, valencia: 7 },
    54: { simbolo: "Xe", nombre: "Xenón", en: 2.6, valencia: 0 },
    55: { simbolo: "Cs", nombre: "Cesio", en: 0.79, valencia: 1 },
    56: { simbolo: "Ba", nombre: "Bario", en: 0.89, valencia: 2 },
    57: { simbolo: "La", nombre: "Lantano", en: 1.1, valencia: 3 },
    58: { simbolo: "Ce", nombre: "Cerio", en: 1.12, valencia: 4 },
    59: { simbolo: "Pr", nombre: "Praseodimio", en: 1.13, valencia: 3 },
    60: { simbolo: "Nd", nombre: "Neodimio", en: 1.14, valencia: 4 },
    61: { simbolo: "Pm", nombre: "Prometio", en: 1.13, valencia: 3 },
    62: { simbolo: "Sm", nombre: "Samario", en: 1.17, valencia: 2 },
    63: { simbolo: "Eu", nombre: "Europio", en: 0.95, valencia: 2 },
    64: { simbolo: "Gd", nombre: "Gadolinio", en: 1.2, valencia: 3 },
    65: { simbolo: "Tb", nombre: "Terbio", en: 1.2, valencia: 4 },
    66: { simbolo: "Dy", nombre: "Disprosio", en: 1.22, valencia: 3 },
    67: { simbolo: "Ho", nombre: "Holmio", en: 1.24, valencia: 3 },
    68: { simbolo: "Er", nombre: "Erbio", en: 1.24, valencia: 3 },
    69: { simbolo: "Tm", nombre: "Tulio", en: 1.25, valencia: 3 },
    70: { simbolo: "Yb", nombre: "Iterbio", en: 1.1, valencia: 2 },
    71: { simbolo: "Lu", nombre: "Lutecio", en: 1.27, valencia: 3 },
    72: { simbolo: "Hf", nombre: "Hafnio", en: 1.3, valencia: 4 },
    73: { simbolo: "Ta", nombre: "Tantalio", en: 1.5, valencia: 5 },
    74: { simbolo: "W", nombre: "Tungsteno", en: 2.36, valencia: 6 },
    75: { simbolo: "Re", nombre: "Renio", en: 1.9, valencia: 7 },
    76: { simbolo: "Os", nombre: "Osmio", en: 2.2, valencia: 8 },
    77: { simbolo: "Ir", nombre: "Iridio", en: 2.20, valencia: 3 },
    78: { simbolo: "Pt", nombre: "Platino", en: 2.28, valencia: 4 },
    79: { simbolo: "Au", nombre: "Oro", en: 2.54, valencia: 1 },
    80: { simbolo: "Hg", nombre: "Mercurio", en: 2.00, valencia: 2 },
    81: { simbolo: "Tl", nombre: "Talio", en: 1.62, valencia: 3 },
    82: { simbolo: "Pb", nombre: "Plomo", en: 2.33, valencia: 4 },
    83: { simbolo: "Bi", nombre: "Bismuto", en: 2.02, valencia: 3 },
    84: { simbolo: "Po", nombre: "Polonio", en: 2.0, valencia: 2 },
    85: { simbolo: "At", nombre: "Astato", en: 2.2, valencia: 1 },
    86: { simbolo: "Rn", nombre: "Radón", en: 2.2, valencia: 0 },
    87: { simbolo: "Fr", nombre: "Francio", en: 0.7, valencia: 1 },
    88: { simbolo: "Ra", nombre: "Radio", en: 0.9, valencia: 2 },
    89: { simbolo: "Ac", nombre: "Actinio", en: 1.1, valencia: 3 },
    90: { simbolo: "Th", nombre: "Torio", en: 1.3, valencia: 4 },
    91: { simbolo: "Pa", nombre: "Protactinio", en: 1.5, valencia: 5 },
    92: { simbolo: "U", nombre: "Uranio", en: 1.38, valencia: 6 },
    93: { simbolo: "Np", nombre: "Neptunio", en: 1.36, valencia: 5 },
    94: { simbolo: "Pu", nombre: "Plutonio", en: 1.28, valencia: 4 },
    95: { simbolo: "Am", nombre: "Americio", en: 1.3, valencia: 3 },
    96: { simbolo: "Cm", multi_replace_file_content: "Curio", en: 1.3, valencia: 4 },
    97: { simbolo: "Bk", nombre: "Berkelio", en: 1.3, valencia: 3 },
    98: { simbolo: "Cf", nombre: "Californio", en: 1.3, valencia: 4 },
    99: { simbolo: "Es", nombre: "Einstenio", en: 1.3, valencia: 3 },
    100: { simbolo: "Fm", nombre: "Fermio", en: 1.3, valencia: 4 },
    101: { simbolo: "Md", nombre: "Mendelevio", en: 1.3, valencia: 3 },
    102: { simbolo: "No", nombre: "Nobelio", en: 1.3, valencia: 2 },
    103: { simbolo: "Lr", nombre: "Lawrencio", en: 1.3, valencia: 3 },
    104: { simbolo: "Rf", nombre: "Rutherfordio", en: 1.3, valencia: 4 },
    105: { simbolo: "Db", nombre: "Dubnio", en: 1.3, valencia: 5 },
    106: { simbolo: "Sg", nombre: "Seaborgio", en: 1.3, valencia: 6 },
    107: { simbolo: "Bh", nombre: "Bohrio", en: 1.3, valencia: 7 },
    108: { simbolo: "Hs", nombre: "Hassio", en: 2.2, valencia: 8 },
    109: { simbolo: "Mt", nombre: "Meitnerio", en: 1.3, valencia: 9 },
    110: { simbolo: "Ds", nombre: "Darmstatio", en: 1.3, valencia: 10 },
    111: { simbolo: "Rg", nombre: "Roentgenio", en: 2.2, valencia: 1 },
    112: { simbolo: "Cn", nombre: "Copernicio", en: 2.2, valencia: 2 },
    113: { simbolo: "Nh", nombre: "Nihonio", en: 2.2, valencia: 3 },
    114: { simbolo: "Fl", nombre: "Flerovio", en: 2.2, valencia: 4 },
    115: { simbolo: "Mc", nombre: "Moscovio", en: 2.2, valencia: 5 },
    116: { simbolo: "Lv", nombre: "Livermorio", en: 2.2, valencia: 6 },
    117: { simbolo: "Ts", nombre: "Teneso", en: 2.2, valencia: 7 },
    118: { simbolo: "Og", nombre: "Oganesón", en: 1.3, valencia: 8 }
};

let seleccionActual = 'A';
let elementoSeleccionadoA = null;
let elementoSeleccionadoB = null;

document.addEventListener("DOMContentLoaded", () => {
    const elementos = document.querySelectorAll('.tabla-periodica .elemento');

    elementos.forEach(el => {
        el.addEventListener('click', () => {
            const num = el.getAttribute('data-num');
            const elementoObj = electronegatividades[num];
            
            if (!elementoObj) return;

            if (seleccionActual === 'A') {
                elementoSeleccionadoA = elementoObj;
                document.getElementById('enA').value = elementoObj.en;
                document.getElementById('simboloA').innerText = elementoObj.simbolo;
                seleccionActual = 'B';
            } else {
                elementoSeleccionadoB = elementoObj;
                document.getElementById('enB').value = elementoObj.en;
                document.getElementById('simboloB').innerText = elementoObj.simbolo;
                seleccionActual = 'A';
            }
        });
    });

    // Eventos para cuando el usuario edita el número manualmente
    const inputA = document.getElementById('enA');
    if (inputA) {
        inputA.addEventListener('input', () => {
            elementoSeleccionadoA = null;
            document.getElementById('simboloA').innerText = "";
        });
    }

    const inputB = document.getElementById('enB');
    if (inputB) {
        inputB.addEventListener('input', () => {
            elementoSeleccionadoB = null;
            document.getElementById('simboloB').innerText = "";
        });
    }
});

function calcularFormula(simboloA, valenciaA, simboloB, valenciaB) {
    if (valenciaA === 0 || valenciaB === 0) {
        return "No forma compuesto (Gas Noble)";
    }

    // Mínimo común múltiplo de las valencias
    const mcm = (a, b) => {
        const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
        return (a * b) / gcd(a, b);
    };

    const total = mcm(valenciaA, valenciaB);
    const subA = total / valenciaA;
    const subB = total / valenciaB;

    // Construir fórmula con subíndices
    const formatSub = (n) => n > 1 ? n.toString() : "";
    return simboloA + formatSub(subA) + simboloB + formatSub(subB);
}

function calcular() {
    const enA = parseFloat(document.getElementById('enA').value);
    const enB = parseFloat(document.getElementById('enB').value);
    const resultado = document.getElementById('resultado');

    if (isNaN(enA) || isNaN(enB)) {
        resultado.innerText = "Por favor ingresa valores válidos para ambas electronegatividades.";
        return;
    }

    const delta = Math.abs(enA - enB);
    let tipo = "";

    if (delta > 1.7) tipo = "Enlace iónico";
    else if (delta >= 0.4) tipo = "Enlace covalente polar";
    else tipo = "Enlace covalente no polar";

    let textoResultado = `ΔEN = ${delta.toFixed(2)} → ${tipo}`;

    // Si los elementos fueron seleccionados de la tabla (no ingresados manualmente)
    if (elementoSeleccionadoA && elementoSeleccionadoB) {
        // Ordenamos para que el menos electronegativo vaya primero (convención química usual)
        // Ejemplo: H2O en lugar de OH2, NaCl en lugar de ClNa.
        let el1, el2;
        if (elementoSeleccionadoA.en <= elementoSeleccionadoB.en) {
            el1 = elementoSeleccionadoA;
            el2 = elementoSeleccionadoB;
        } else {
            el1 = elementoSeleccionadoB;
            el2 = elementoSeleccionadoA;
        }

        const formula = calcularFormula(el1.simbolo, el1.valencia, el2.simbolo, el2.valencia);
        textoResultado += `\nPosible compuesto: ${formula}`;
    } else {
        textoResultado += `\n(Fórmula no calculable sin elementos de la tabla)`;
    }

    resultado.innerText = textoResultado;
}

function limpiar() {
    document.getElementById('enA').value = "";
    document.getElementById('enB').value = "";
    document.getElementById('simboloA').innerText = "";
    document.getElementById('simboloB').innerText = "";
    document.getElementById('resultado').innerText = "";
    
    elementoSeleccionadoA = null;
    elementoSeleccionadoB = null;
    seleccionActual = 'A';
}

/*Efecto del contenido */
document.addEventListener("DOMContentLoaded", () => {
  const animados = document.querySelectorAll(".animado");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.classList.remove("hidden");
      } else {
        entry.target.classList.remove("visible");
        entry.target.classList.add("hidden");
      }
    });
  }, { threshold: 0.2 });

  animados.forEach(el => observer.observe(el));
});


