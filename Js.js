// Get DOM elements
const btnCalcular = document.getElementById('BtnCalular');
const imcDisplay = document.getElementById('IMC');
const btnNovoCalculo = document.getElementById('submit');
const resultContainer = document.getElementById('ResultadoContainer');
const form = document.getElementById('imcForm');

// Error elements
const nomeErro = document.getElementById('nomeerro');
const alturaErro = document.getElementById('alturaerro');
const pesoErro = document.getElementById('pesoerro');

// Table rows for highlighting
const rows = {
    underweight: document.getElementById('row-underweight'),
    normal: document.getElementById('row-normal'),
    overweight: document.getElementById('row-overweight'),
    obesity: document.getElementById('row-obesity'),
    severe: document.getElementById('row-severe')
};

// Constants for IMC ranges
const IMC_RANGES = {
    UNDERWEIGHT: 18.5,
    NORMAL: 25.0,
    OVERWEIGHT: 30.0,
    OBESITY: 40.0
};

function clearErrors() {
    nomeErro.style.display = 'none';
    alturaErro.style.display = 'none';
    pesoErro.style.display = 'none';
}

function clearHighlight() {
    Object.values(rows).forEach(row => row.classList.remove('highlight'));
}

function validateInput(nome, altura, peso) {
    let isValid = true;

    if (!nome) {
        nomeErro.style.display = 'block';
        isValid = false;
    }
    if (!altura || isNaN(altura) || altura <= 0) {
        alturaErro.style.display = 'block';
        isValid = false;
    }
    if (!peso || isNaN(peso) || peso <= 0) {
        pesoErro.style.display = 'block';
        isValid = false;
    }

    return isValid;
}

function calculateIMC() {
    clearErrors();
    clearHighlight();

    const nome = document.getElementById('Nome').value.trim();
    const alturaCm = parseFloat(document.getElementById('Altura').value);
    const peso = parseFloat(document.getElementById('Peso').value);

    if (!validateInput(nome, alturaCm, peso)) {
        return;
    }

    const alturaM = alturaCm / 100; // Convert cm to meters
    const imc = peso / (alturaM * alturaM);
    const imcFormatted = imc.toFixed(2);

    let classification = '';
    let rowToHighlight = null;

    if (imc < IMC_RANGES.UNDERWEIGHT) {
        classification = 'Abaixo do peso';
        rowToHighlight = rows.underweight;
    } else if (imc < IMC_RANGES.NORMAL) {
        classification = 'Peso normal';
        rowToHighlight = rows.normal;
    } else if (imc < IMC_RANGES.OVERWEIGHT) {
        classification = 'Sobrepeso';
        rowToHighlight = rows.overweight;
    } else if (imc < IMC_RANGES.OBESITY) {
        classification = 'Obesidade';
        rowToHighlight = rows.obesity;
    } else {
        classification = 'Obesidade grave';
        rowToHighlight = rows.severe;
    }

    // Display result
    imcDisplay.innerHTML = `
        <strong>Nome:</strong> ${nome}<br>
        <strong>IMC:</strong> ${imcFormatted}<br>
        <strong>Classificação:</strong> ${classification}
    `;

    // Highlight table row
    if (rowToHighlight) {
        rowToHighlight.classList.add('highlight');
    }

    // Show reset button
    btnNovoCalculo.style.display = 'block';
    btnCalcular.style.display = 'none';
}

function resetCalculator() {
    form.reset();
    imcDisplay.innerHTML = '';
    clearErrors();
    clearHighlight();
    btnNovoCalculo.style.display = 'none';
    btnCalcular.style.display = 'block';
}

// Event Listeners
btnCalcular.addEventListener('click', calculateIMC);
btnNovoCalculo.addEventListener('click', resetCalculator);