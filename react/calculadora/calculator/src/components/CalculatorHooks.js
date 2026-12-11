// Importa React y el hook para guardar valores que cambian en pantalla.
import React, { useState } from 'react';
// Importa la función que resuelve las operaciones matemáticas.
import { evaluate } from 'mathjs';
// Importa el grupo de botones de la calculadora.
import ButtonPanel from './ButtonPanel';
// Importa el componente que muestra el valor actual.
import Display from './Display';

// Calcula dos números y devuelve el resultado o "Error".
function calculate(prev, next, operator) {
    // Cambia los signos de multiplicar y dividir a los que usa mathjs.
    const opMap = { '×': '*', '÷': '/' };
    // Conserva + y -; para × y ÷ usa los signos de mathjs.
    const op = opMap[operator] || operator;

    // Intenta resolver la operación para poder manejar errores.
    try {
        // Construye la operación como texto y la calcula.
        const result = evaluate(`${prev} ${op} ${next}`);
        // Devuelve "Error" si el resultado no es un número válido.
        if (!isFinite(result)) return 'Error';
        // Quita decimales innecesarios y limita el resultado a 10 decimales.
        return Number.isInteger(result) ? result : parseFloat(result.toFixed(10));
    } catch (error) {
        // Devuelve "Error" si mathjs no puede calcular la operación.
        return 'Error';
    }
}

// Define la calculadora como un componente funcional que usa hooks.
function CalculatorHooks() {
    // Guarda el número que aparece en la pantalla.
    const [displayValue, setDisplayValue] = useState('0');
    // Guarda el primer número de la operación pendiente.
    const [previousValue, setPreviousValue] = useState(null);
    // Guarda el operador elegido (+, -, × o ÷).
    const [operator, setOperator] = useState(null);
    // Indica si el siguiente dígito debe empezar un número nuevo.
    const [waitingForOperand, setWaitingForOperand] = useState(false);

    // Recibe el botón pulsado y llama a la acción correspondiente.
    const handleClick = (label) => {
        // Si el botón contiene un dígito, lo añade al número.
        if ('0123456789'.includes(label)) {
            inputNumber(label);
        // Si se pulsó el punto, añade un decimal.
        } else if (label === '.') {
            inputDecimal();
        // Si se pulsó un operador, inicia o continúa una operación.
        } else if (['+', '-', '×', '÷'].includes(label)) {
            handleOperator(label);
        // Si se pulsó igual, calcula el resultado.
        } else if (label === '=') {
            handleEquals();
        // Si se pulsó AC, borra los valores y reinicia.
        } else if (label === 'AC') {
            clear();
        // Si se pulsó +/-, cambia el signo del número visible.
        } else if (label === '+/-') {
            toggleSign();
        // Si se pulsó %, convierte el número a porcentaje.
        } else if (label === '%') {
            percent();
        }
    };

    // Añade un dígito al número que se muestra.
    const inputNumber = (digit) => {
        // Si se espera un número nuevo, muestra el dígito como su primer carácter.
        if (waitingForOperand) {
            setDisplayValue(digit);
            setWaitingForOperand(false);
        } else {
            // Reemplaza el cero inicial o añade el dígito al número actual.
            setDisplayValue(displayValue === '0' ? digit : displayValue + digit);
        }
    };

    // Añade un punto decimal al número que se muestra.
    const inputDecimal = () => {
        // Si se empieza un número nuevo, lo inicia con "0.".
        if (waitingForOperand) {
            setDisplayValue('0.');
            setWaitingForOperand(false);
        // Solo añade el punto si el número todavía no tiene uno.
        } else if (!displayValue.includes('.')) {
            setDisplayValue(displayValue + '.');
        }
    };

    // Guarda un operador o calcula la operación pendiente antes de continuar.
    const handleOperator = (nextOperator) => {
        // No permite iniciar operaciones si la pantalla muestra un error.
        if (displayValue === 'Error') return;

        // Si ya hay dos números, calcula el resultado parcial.
        if (operator && !waitingForOperand) {
            // Calcula con el primer número, el número visible y el operador guardado.
            const result = calculate(previousValue, displayValue, operator);

            // Si el cálculo falla, muestra el error y limpia la operación pendiente.
            if (result === 'Error') {
                setDisplayValue('Error');
                setPreviousValue(null);
                setOperator(null);
                setWaitingForOperand(true);
            } else {
                // Muestra el resultado y lo guarda como primer número de la siguiente operación.
                setDisplayValue(String(result));
                setPreviousValue(String(result));
                setOperator(nextOperator);
                setWaitingForOperand(true);
            }
        } else {
            // Guarda el número visible y el operador para calcularlos más tarde.
            setPreviousValue(displayValue);
            setOperator(nextOperator);
            setWaitingForOperand(true);
        }
    };

    // Calcula la operación pendiente cuando se pulsa "=".
    const handleEquals = () => {
        // No calcula si falta un operador o si todavía no se escribió el segundo número.
        if (!operator || waitingForOperand) return;

        // Calcula la operación con los valores guardados.
        const result = calculate(previousValue, displayValue, operator);
        // Muestra el resultado.
        setDisplayValue(String(result));
        // Borra los datos de la operación que acaba de terminar.
        setPreviousValue(null);
        setOperator(null);
        // Prepara la calculadora para una nueva entrada.
        setWaitingForOperand(true);
    };

    // Vuelve a dejar la calculadora en su estado inicial.
    const clear = () => {
        // Muestra cero y borra los valores de la operación anterior.
        setDisplayValue('0');
        setPreviousValue(null);
        setOperator(null);
        setWaitingForOperand(false);
    };

    // Cambia de positivo a negativo, o de negativo a positivo, el número visible.
    const toggleSign = () => {
        // No cambia cero ni el mensaje de error.
        if (displayValue === '0' || displayValue === 'Error') return;
        // Espera a que se escriba el siguiente número si ya se pulsó un operador.
        if (waitingForOperand && operator) return;
        // Cambia el signo y guarda el resultado como texto para mostrarlo.
        setDisplayValue(String(-Number(displayValue)));
    };

    // Divide el número visible entre 100 para obtener su porcentaje.
    const percent = () => {
        // No aplica porcentaje a un mensaje de error.
        if (displayValue === 'Error') return;
        // Espera a que se escriba el siguiente número de la operación.
        if (waitingForOperand && operator) return;
        // Calcula el número dividido entre 100 y muestra el resultado.
        setDisplayValue(String(calculate(displayValue, '100', '÷')));
    };

    // Muestra la pantalla y los botones de la calculadora.
    return (
        <div className="calculator">
            {/* Muestra el número o resultado actual. */}
            <Display value={displayValue} />
            {/* Muestra los botones y envía sus clics a handleClick. */}
            <ButtonPanel onButtonClick={handleClick} />
        </div>
    );
}

// Permite importar el componente desde otros archivos.
export default CalculatorHooks;