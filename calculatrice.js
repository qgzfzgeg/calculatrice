// Récupérer l'écran et tous les boutons
const screen = document.getElementById('screen');
const buttons = document.querySelectorAll('.calc-button');

let currentInput = '';
let previousInput = '';
let operator = '';

// Mettre à jour l'écran
function updateScreen() {
    screen.textContent = currentInput || '0';
}

// Ajouter un chiffre ou un point
function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) return;
    currentInput += number;
    updateScreen();
}

// Choisir un opérateur
function chooseOperator(op) {
    if (currentInput === '') return;
    if (previousInput !== '') calculate();
    operator = op;
    previousInput = currentInput;
    currentInput = '';
}

// Calculer le résultat
function calculate() {
    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(curr)) return;

    let result;
    switch (operator) {
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
        case '*':
            result = prev * curr;
            break;
        case '/':
            if (curr === 0) {
                alert("Erreur : division par zéro");
                clearAll();
                return;
            }
            result = prev / curr;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    operator = '';
    previousInput = '';
    updateScreen();
}

// Réinitialiser la calculatrice
function clearAll() {
    currentInput = '';
    previousInput = '';
    operator = '';
    updateScreen();
}

// Effacer le dernier chiffre
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateScreen();
}

// Fonctions scientifiques
function applyFunction(action) {
    let value = parseFloat(currentInput);
    if (isNaN(value)) return;

    let result;
    switch (action) {
        case 'sqrt':
            result = Math.sqrt(value);
            break;
        case 'pow':
            result = Math.pow(value, 2);
            break;
        case 'pow3':
            result = Math.pow(value, 3);
            break;
        case 'exp':
            result = Math.exp(value);
            break;
        case 'sin':
            result = Math.sin(value);
            break;
        case 'cos':
            result = Math.cos(value);
            break;
        case 'tan':
            result = Math.tan(value);
            break;
        case 'log':
            result = Math.log10(value);
            break;
        case 'ln':
            result = Math.log(value);
            break;
        case 'pi':
            result = Math.PI;
            break;
        case 'e':
            result = Math.E;
            break;
        case 'toggle-sign':
            result = -value;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    updateScreen();
}

// Écouter tous les boutons
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');
        const action = button.getAttribute('data-action');

        if (action) {
            switch (action) {
                case 'clear':
                    clearAll();
                    break;
                case 'backspace':
                    deleteLast();
                    break;
                case 'equals':
                    calculate();
                    break;
                default:
                    applyFunction(action);
                    break;
            }
        } else if (value) {
            if (['+', '-', '*', '/'].includes(value)) {
                chooseOperator(value);
            } else {
                appendNumber(value);
            }
        }
    });
});
