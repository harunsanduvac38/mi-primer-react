import { useState } from 'react'

const Contador = () => {
  const[valor, setValor] = useState(0);

  return(
    <>
      <button id="counter" className="counter" onClick={() => setValor(valor + 1)}>
        Contador: {valor}
      </button>
    </>
  );
};

export default Contador