import { useState } from 'react'


const Interruptor = () => {
  const [luz, setLuz] = useState("Apagado");

  return(
    <>
    <button className="icon" onClick={() => setLuz(luz === "Apagado" ? "Encendido" : "Apagado")}>
      La luz está: {luz}
    </button>
    </>
  );

};

export default Interruptor