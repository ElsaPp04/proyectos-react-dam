import React, { useState } from 'react';
import ContadorHooks from './components/ContadorHooks';

function App() {
  const [num, setNum] = useState(0);

  const incrementar = () => {
    setNum(valorActual => valorActual + 1);
  };

  const decrementar = () => {
    setNum(valorActual => {
      if (valorActual > 0) {
        return valorActual - 1;
      }
      return valorActual;
    });
  };

  const resetear = () => {
    setNum(0);
  };

  return (
    <ContadorHooks
      num={num}
      incrementar={incrementar}
      decrementar={decrementar}
      resetear={resetear}
    />
  );
}

export default App;