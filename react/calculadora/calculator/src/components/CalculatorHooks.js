import React, { useState } from 'react';
import ButtonPanel from './ButtonPanel';
import Display from './Display';

function CalculatorHooks() {
    // Un useState por cada campo del estado
    const [displayValue, setDisplayValue] = useState('0');
    const [previousValue, setPreviousValue] = useState(null);
    const [operator, setOperator] = useState(null);
    const [waitingForOperand, setWaitingForOperand] = useState(false);

    // Calcula con la API REST de mathjs (GET). Es async porque hay que esperar la respuesta.
    const calculate = async (prev, next, op) => {
        const opMap = { '×': '*', '÷': '/' };
        const expression = `${prev} ${opMap[op] || op} ${next}`;
        try {
            // encodeURIComponent convierte la expresión para que vaya bien en la URL
            const response = await fetch(
                'https://api.mathjs.org/v4/?expr=' + encodeURIComponent(expression)
            );
            const text = await response.text();   // la API devuelve el resultado como texto
            const result = Number(text);
            if (!response.ok || !isFinite(result)) return 'Error'; // por ejemplo 5 ÷ 0
            return String(parseFloat(result.toFixed(10)));
        } catch (error) {
            return 'Error';
        }
    };

    const handleClick = async (label) => {
        if ('0123456789'.includes(label)) {
            inputNumber(label);
        } else if (label === '.') {
            inputDecimal();
        } else if (['+', '-', '×', '÷'].includes(label)) {
            await handleOperator(label);
        } else if (label === '=') {
            await handleEquals();
        } else if (label === 'AC') {
            clear();
        } else if (label === '+/-') {
            toggleSign();
        } else if (label === '%') {
            await percent();
        }
    };

    const inputNumber = (digit) => {
        if (waitingForOperand) {
            setDisplayValue(digit);
            setWaitingForOperand(false);
        } else {
            setDisplayValue(displayValue === '0' ? digit : displayValue + digit);
        }
    };

    const inputDecimal = () => {
        if (waitingForOperand) {
            setDisplayValue('0.');
            setWaitingForOperand(false);
        } else if (!displayValue.includes('.')) {
            setDisplayValue(displayValue + '.');
        }
    };

    const handleOperator = async (nextOperator) => {
        if (displayValue === 'Error') return;

        // Si ya había una operación pendiente, se calcula primero
        if (operator && !waitingForOperand) {
            const result = await calculate(previousValue, displayValue, operator);
            if (result === 'Error') {
                setDisplayValue('Error');
                setPreviousValue(null);
                setOperator(null);
            } else {
                setDisplayValue(result);
                setPreviousValue(result);
                setOperator(nextOperator);
            }
        } else {
            setPreviousValue(displayValue);
            setOperator(nextOperator);
        }
        setWaitingForOperand(true);
    };

    const handleEquals = async () => {
        if (!operator || waitingForOperand) return;

        const result = await calculate(previousValue, displayValue, operator);
        setDisplayValue(result);
        setPreviousValue(null);
        setOperator(null);
        setWaitingForOperand(true);
    };

    const clear = () => {
        setDisplayValue('0');
        setPreviousValue(null);
        setOperator(null);
        setWaitingForOperand(false);
    };

    const toggleSign = () => {
        if (displayValue === '0' || displayValue === 'Error') return;
        if (waitingForOperand && operator) return;
        setDisplayValue(String(-Number(displayValue)));
    };

    const percent = async () => {
        if (displayValue === 'Error') return;
        if (waitingForOperand && operator) return;
        setDisplayValue(await calculate(displayValue, '100', '÷'));
    };

    return (
        <div className="calculator">
            <Display value={displayValue} />
            <ButtonPanel onButtonClick={handleClick} />
        </div>
    );
}

export default CalculatorHooks;