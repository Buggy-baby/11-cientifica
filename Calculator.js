import React, { useState } from 'react';
import Button from './Button';
import './calculator.css';
import { evaluate, factorial, combinations, permutations } from 'mathjs';

const buttons = [
  ['SHIFT', 'MENU', '◀', '▶', 'AC', 'DEL'],
  ['DRG', 'FSE', 'MTRX', 'π', 'd/dx', '/'],
  ['hyp', 'sin', 'cos', 'tan', 'e', 'log'],
  ['(', ')', '√', '^', 'n!', 'nCr'],
  ['7', '8', '9', 'nPr', 'mod', 'Ans'],
  ['4', '5', '6', '*', '-', '+/-'],
  ['1', '2', '3', '+', '.', 'EXP'],
  ['0', '', '', '=', '', ''],
];

function formatResults(result) {
  if (isNaN(result)) return result;
  const dec = result;
  const bin = '0b' + Math.floor(result).toString(2);
  const oct = '0o' + Math.floor(result).toString(8);
  const hex = '0x' + Math.floor(result).toString(16).toUpperCase();
  return (
    <div>
      <div>Decimal: {dec}</div>
      <div>Binario: {bin}</div>
      <div>Octal: {oct}</div>
      <div>Hexadecimal: {hex}</div>
    </div>
  );
}

export default function Calculator() {
  const [display, setDisplay] = useState('');
  const [ans, setAns] = useState('');
  const [result, setResult] = useState('');

  const handleClick = (label) => {
    if (label === 'AC') {
      setDisplay('');
      setResult('');
    } else if (label === 'DEL') {
      setDisplay(display.slice(0, -1));
    } else if (label === '=') {
      try {
        let expr = display
          .replace(/π/g, 'pi')
          .replace(/e/g, 'e')
          .replace(/√/g, 'sqrt')
          .replace(/n!/g, '!')
          .replace(/nCr/g, 'C')
          .replace(/nPr/g, 'P')
          .replace(/mod/g, 'mod');
        // nCr y nPr
        expr = expr.replace(/(\d+)C(\d+)/g, (_, n, r) => `combinations(${n},${r})`);
        expr = expr.replace(/(\d+)P(\d+)/g, (_, n, r) => `permutations(${n},${r})`);
        // Evaluar con mathjs
        const evalResult = evaluate(expr);
        setResult(formatResults(evalResult));
        setDisplay(evalResult.toString());
        setAns(evalResult.toString());
      } catch {
        setResult('Error');
        setDisplay('Error');
      }
    } else if (label === 'Ans') {
      setDisplay(display + ans);
    } else if (label === '+/-') {
      if (display) {
        if (display[0] === '-') setDisplay(display.slice(1));
        else setDisplay('-' + display);
      }
    } else {
      setDisplay(display + label);
    }
  };

  return (
    <div className="calculator">
      <div className="display">
        {display || '0'}
        <div style={{fontSize: '0.7em', marginTop: '8px'}}>{result}</div>
      </div>
      <div className="buttons">
        {buttons.flat().map((btn, i) =>
          btn ? (
            <Button
              key={i}
              label={btn}
              onClick={handleClick}
              className="calc-btn"
            />
          ) : (
            <div key={i}></div>
          )
        )}
      </div>
    </div>
  );
}