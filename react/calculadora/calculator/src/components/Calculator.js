// Importa React y la clase necesaria para crear un componente con estado.
import React, { Component } from 'react';
// Importa la función que resuelve las operaciones matemáticas.
import { evaluate } from 'mathjs';
// Importa el grupo de botones de la calculadora.
import ButtonPanel from './ButtonPanel';
// Importa el componente que muestra el valor actual.
import Display from './Display';

// Define el componente principal de la calculadora.
class Calculator extends Component {
    // Prepara el estado inicial del componente.
    constructor() {
        // Inicializa la parte de React heredada por el componente.
        super();
        // Guarda el número visible y los datos de la operación pendiente.
        this.state = {
            displayValue: '0',        // Número que aparece en pantalla.
            previousValue: null,      // Primer número de la operación.
            operator: null,           // Operador elegido.
            waitingForOperand: false  // Indica si se va a escribir un número nuevo.
        };
    }

    // Recibe dos números y el operador, y devuelve el resultado.
    calculate = (prev, next, operator) => {
        // Cambia los signos de multiplicar y dividir a los que usa mathjs.
        const opMap = { '×': '*', '÷': '/' };
        // Usa el signo cambiado si existe; para + y - deja el signo original.
        const op = opMap[operator] || operator;
        // Intenta realizar la operación para poder manejar errores.
        try {
            // Construye la operación como texto y la calcula con mathjs.
            const result = evaluate(`${prev} ${op} ${next}`);
            // Devuelve "Error" si el resultado no es un número válido.
            if (!isFinite(result)) return 'Error'; // Por ejemplo, al dividir entre cero.
            // Quita decimales innecesarios y limita el resultado a 10 decimales.
            return Number.isInteger(result) ? result : parseFloat(result.toFixed(10));
        } catch (error) {
            // Devuelve "Error" si mathjs no puede calcular la operación.
            return 'Error';
        }
    };

    // Recibe el texto del botón y decide qué acción ejecutar.
    handleClick = (label) => {
        // Si el botón contiene un dígito, lo añade al número.
        if ('0123456789'.includes(label)) {
            this.inputNumber(label);
        // Si se pulsó el punto, añade un decimal.
        } else if (label === '.') {
            this.inputDecimal();
        // Si se pulsó un operador, inicia o continúa una operación.
        } else if (['+', '-', '×', '÷'].includes(label)) {
            this.handleOperator(label);
        // Si se pulsó igual, calcula el resultado.
        } else if (label === '=') {
            this.handleEquals();
        // Si se pulsó AC, borra los valores y reinicia.
        } else if (label === 'AC') {
            this.clear();
        // Si se pulsó +/-, cambia el signo del número visible.
        } else if (label === '+/-') {
            this.toggleSign();
        // Si se pulsó %, convierte el número a porcentaje.
        } else if (label === '%') {
            this.percent();
        }
    };

    // Añade un dígito al número que se muestra.
    inputNumber = (digit) => {
        // Lee el número visible y comprueba si debe empezar uno nuevo.
        const { displayValue, waitingForOperand } = this.state;
        // Si ya se pulsó un operador, el dígito empieza el siguiente número.
        if (waitingForOperand) {
            // Muestra el dígito y deja de esperar el inicio del número.
            this.setState({
                displayValue: digit, // Muestra el dígito recién pulsado.
                waitingForOperand: false // Indica que ya se está escribiendo el número.
            });
        } else {
            // Reemplaza el cero inicial o añade el dígito al número actual.
            this.setState({
                displayValue: displayValue === '0' ? digit : displayValue + digit // Actualiza el número visible.
            });
        }
    };

    // Añade un punto decimal al número que se muestra.
    inputDecimal = () => {
        // Lee el número visible y comprueba si se está empezando otro número.
        const { displayValue, waitingForOperand } = this.state;
        // Si se empieza otro número, lo inicia con "0.".
        if (waitingForOperand) {
            this.setState({
                displayValue: '0.', // Empieza el número con cero y punto.
                waitingForOperand: false // Indica que ya se está escribiendo el número.
            });
        // Si aún no hay punto decimal, lo añade al número.
        } else if (!displayValue.includes('.')) {
            this.setState({
                displayValue: displayValue + '.' // Añade el punto al número visible.
            });
        }
    };

    // Guarda un operador o calcula la operación pendiente antes de continuar.
    handleOperator = (nextOperator) => {
        // Lee los valores que necesita para decidir qué operación hacer.
        const { displayValue, previousValue, operator, waitingForOperand } = this.state;

        // No permite iniciar operaciones si la pantalla muestra un error.
        if (displayValue === 'Error') return;

        // Si ya se escribieron los dos números, calcula el resultado parcial.
        if (operator && !waitingForOperand) {
            // Calcula usando el primer número, el actual y el operador guardado.
            const result = this.calculate(previousValue, displayValue, operator);
            // Si el cálculo falla, muestra el error y limpia la operación pendiente.
            if (result === 'Error') {
                this.setState({
                    displayValue: 'Error', // Muestra que la operación no se pudo realizar.
                    previousValue: null, // Borra el primer número guardado.
                    operator: null, // Borra el operador pendiente.
                    waitingForOperand: true // Espera a que se empiece otro número.
                });
            } else {
                // Muestra el resultado y lo guarda para la siguiente operación.
                this.setState({
                    displayValue: String(result), // Muestra el resultado parcial.
                    previousValue: String(result), // Usa el resultado como primer número.
                    operator: nextOperator, // Guarda el operador recién pulsado.
                    waitingForOperand: true // Espera el segundo número.
                });
            }
        } else {
            // Guarda el número visible y el operador para calcularlos más tarde.
            this.setState({
                previousValue: displayValue, // Guarda el primer número.
                operator: nextOperator, // Guarda el operador elegido.
                waitingForOperand: true // Espera a que se escriba el segundo número.
            });
        }
    };

    // Calcula la operación pendiente cuando se pulsa "=".
    handleEquals = () => {
        // Lee los números, el operador y el estado de entrada.
        const { displayValue, previousValue, operator, waitingForOperand } = this.state;

        // No calcula si falta un operador o si todavía no se escribió el segundo número.
        if (!operator || waitingForOperand) return;

        // Calcula la operación con los valores guardados.
        const result = this.calculate(previousValue, displayValue, operator);
        // Muestra el resultado y borra los datos de la operación pendiente.
        this.setState({
            displayValue: String(result), // Muestra el resultado como texto.
            previousValue: null, // Borra el primer número guardado.
            operator: null, // Borra el operador usado.
            waitingForOperand: true // Prepara la calculadora para una nueva entrada.
        });
    };

    // Vuelve a dejar la calculadora en su estado inicial.
    clear = () => {
        // Muestra cero y borra los valores de la operación anterior.
        this.setState({
            displayValue: '0', // Restablece la pantalla a cero.
            previousValue: null, // Borra el primer número guardado.
            operator: null, // Borra el operador pendiente.
            waitingForOperand: false // Indica que se puede empezar a escribir.
        });
    };

    // Cambia de positivo a negativo, o de negativo a positivo, el número visible.
    toggleSign = () => {
        // Lee el número y comprueba si hay un operador esperando otro número.
        const { displayValue, operator, waitingForOperand } = this.state;
        // No cambia cero ni el mensaje de error.
        if (displayValue === '0' || displayValue === 'Error') return;
        // No cambia el signo mientras falte escribir el número siguiente.
        if (waitingForOperand && operator) return;
        // Convierte el número a negativo o positivo y lo muestra.
        this.setState({
            displayValue: String(-Number(displayValue)) // Convierte el texto a número, cambia su signo y lo muestra como texto.
        });
    };

    // Divide el número visible entre 100 para obtener su porcentaje.
    percent = () => {
        // Lee el número y comprueba si hay una operación esperando otro número.
        const { displayValue, operator, waitingForOperand } = this.state;
        // No aplica porcentaje a un mensaje de error.
        if (displayValue === 'Error') return;
        // Espera a que se escriba el siguiente número de la operación.
        if (waitingForOperand && operator) return;
        // Calcula el número dividido entre 100 y muestra el resultado.
        this.setState({
            displayValue: String(this.calculate(displayValue, '100', '÷')) // Divide el valor entre 100 y lo muestra como texto.
        });
    };

    // Define qué elementos se muestran en la página.
    render() {
        // Devuelve el contenedor que reúne la pantalla y los botones.
        return (
            <div className="calculator">
                {/* Muestra el número o resultado actual. */}
                <Display value={this.state.displayValue} />
                {/* Muestra los botones y conecta sus clics con handleClick. */}
                <ButtonPanel onButtonClick={this.handleClick} />
            </div>
        );
    }
}

// Permite importar Calculator desde otros archivos.
export default Calculator;